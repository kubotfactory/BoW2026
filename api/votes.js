const { OAuth2Client } = require('google-auth-library');
const { CATEGORIES, GOOGLE_CLIENT_ID } = require('../ballot-config');

const google = new OAuth2Client();
const redisPrefix = process.env.VERCEL_ENV === 'production' ? 'bow2026' : 'bow2026:test';
const roundKey = `${redisPrefix}:round`;
const organizers = new Set((process.env.VOTE_RESULTS_ADMINS || '').toLowerCase().split(',')
    .map(email => email.trim()).filter(Boolean));

// Return the first vote on retries and concurrent submissions from the same account.
const saveVote = `
    if (redis.call('GET', KEYS[3]) or '0') ~= ARGV[4] then return false end
    local existing = redis.call('HGET', KEYS[1], ARGV[1])
    if existing then return existing end
    redis.call('HINCRBY', KEYS[2], ARGV[2], 1)
    redis.call('HSET', KEYS[1], ARGV[1], ARGV[3])
    return ARGV[3]
`;

// Advance only the round the organizer reviewed, so a retry cannot reset a new round.
const resetVotes = `
    if (redis.call('GET', KEYS[1]) or '0') ~= ARGV[1] then return false end
    return redis.call('INCR', KEYS[1])
`;

async function redis(command) {
    const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
    if (!url || !token) throw new Error('Redis credentials are missing');

    const response = await fetch(url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(command),
        signal: AbortSignal.timeout(8000)
    });
    const { result, error } = await response.json();
    if (!response.ok || error) throw new Error('Redis command failed');
    return result;
}

module.exports = async function votes(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'GET' && req.method !== 'POST') {
        res.setHeader('Allow', 'GET, POST');
        return res.status(405).json({ error: 'method_not_allowed' });
    }

    const idToken = /^Bearer (\S+)$/i.exec(req.headers.authorization || '')?.[1];
    if (!idToken) return res.status(401).json({ error: 'sign_in_required' });

    let user;
    try {
        const ticket = await google.verifyIdToken({ idToken, audience: GOOGLE_CLIENT_ID });
        user = ticket.getPayload();
        if (!user?.sub) return res.status(401).json({ error: 'invalid_google_token' });
    } catch {
        return res.status(401).json({ error: 'invalid_google_token' });
    }

    const resultsView = req.query?.view === 'results';
    if (resultsView && (user.email_verified !== true || !organizers.has(user.email?.toLowerCase()))) {
        return res.status(403).json({ error: 'organizer_required' });
    }

    try {
        if (resultsView && req.method === 'POST') {
            const { confirmation, round } = req.body || {};
            if (confirmation !== 'RESET' || typeof round !== 'string' || !/^\d{1,19}$/.test(round)) {
                return res.status(400).json({ error: 'reset_confirmation_required' });
            }
            const nextRound = await redis(['EVAL', resetVotes, 1, roundKey, round]);
            if (nextRound === null) return res.status(409).json({ error: 'round_changed' });
            return res.status(200).json({ round: String(nextRound) });
        }

        const round = String(await redis(['GET', roundKey]) ?? '0');
        const roundPrefix = round === '0' ? redisPrefix : `${redisPrefix}:round:${round}`;
        const ballotKey = `${roundPrefix}:ballot:${user.sub}`;
        const resultsKey = `${roundPrefix}:results`;
        if (resultsView) {
            const entries = await redis(['HGETALL', resultsKey]);
            const counts = new Map();
            for (let i = 0; i < entries.length; i += 2) {
                counts.set(entries[i], Number(entries[i + 1]));
            }
            const categories = CATEGORIES.map(category => ({
                title: category.title,
                nominees: category.nominees.map(({ name }) => ({
                    name,
                    votes: counts.get(`${category.id} | ${name}`) ?? 0
                })).sort((a, b) => b.votes - a.votes)
            }));
            return res.status(200).json({ categories, round });
        }

        if (req.method === 'GET') {
            const entries = await redis(['HGETALL', ballotKey]);
            const votes = {};
            for (let i = 0; i < entries.length; i += 2) {
                votes[entries[i]] = JSON.parse(entries[i + 1]);
            }
            const { sub, email, name, picture } = user;
            return res.status(200).json({ user: { sub, email, name, picture }, votes });
        }

        const { categoryId, nominee } = req.body || {};
        const category = CATEGORIES.find(entry => entry.id === categoryId);
        if (!category?.nominees.some(entry => entry.name === nominee)) {
            return res.status(400).json({ error: 'invalid_nominee' });
        }

        const vote = { nominee, locked: true, votedAt: new Date().toISOString() };
        const saved = await redis(['EVAL', saveVote, 3, ballotKey, resultsKey, roundKey,
            categoryId, `${categoryId} | ${nominee}`, JSON.stringify(vote), round]);
        if (saved === null) return res.status(503).json({ error: 'round_changed' });
        const savedVote = JSON.parse(saved);
        return res.status(savedVote.nominee === nominee ? 200 : 409).json({ vote: savedVote });
    } catch (error) {
        console.error('Vote database unavailable:', error.message);
        return res.status(503).json({ error: 'database_unavailable' });
    }
};
