const GOOGLE_CLIENT_ID = "366643402367-u0asb6h054b2s0fdq2h06a5bjkir5qr7.apps.googleusercontent.com";

const CATEGORIES = [
    {
        id: "best-resonator-gameplay",
        title: "Best Resonator Gameplay",
        tileTopic: "Resonator Gameplay",
        thaiTitle: "เกมเพลย์ตัวละครยอดเยี่ยม",
        type: "image",
        nominees: [
            { name: "Aemeath", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconRolePile/T_IconRole_Pile_Aimisi_UI.png" },
            { name: "Sigrika", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconRolePile/T_IconRole_Pile_xigelika_UI.png" },
            { name: "Hiyuki", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconRolePile/T_IconRole_Pile_FeiXue_UI.png" },
            { name: "Yangyang Xuanling", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconRolePile/T_IconRole_Pile_XuanLing_UI.png" },
            { name: "Jingran", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconRolePile/T_IconRole_Pile_jingran_UI.png" },
            { name: "Hsin", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconRolePile/T_IconRole_Pile_Xin_UI.png" },
            { name: "Suoming", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconRolePile/T_IconRole_Pile_SuoMing_UI.png" }
        ]
    },
    {
        id: "best-resonator-design",
        title: "Best Resonator Design",
        tileTopic: "Resonator Design",
        thaiTitle: "การออกแบบตัวละครยอดเยี่ยม",
        type: "image",
        nominees: [
            { name: "Lynae", media: "https://static.wikia.nocookie.net/wutheringwaves/images/7/72/Lynae_Full_Sprite.png/revision/latest?cb=20260101051310" },
            { name: "Mornye", media: "https://static.wikia.nocookie.net/wutheringwaves/images/d/db/Mornye_Full_Sprite.png/revision/latest?cb=20260101051234" },
            { name: "Aemeath", media: "https://static.wikia.nocookie.net/wutheringwaves/images/6/60/Aemeath_Full_Sprite.png/revision/latest?cb=20260204133237" },
            { name: "Hiyuki", media: "https://static.wikia.nocookie.net/wutheringwaves/images/7/72/Hiyuki_Full_Sprite.png/revision/latest?cb=20260430155021" },
            { name: "Denia", media: "https://static.wikia.nocookie.net/wutheringwaves/images/b/b8/Denia_Full_Sprite.png/revision/latest?cb=20260521062738" },
            { name: "Suisui", media: "https://static.wikia.nocookie.net/wutheringwaves/images/8/84/Suisui_Full_Sprite.png/revision/latest?cb=20260711114717" },
            { name: "Hsin", media: "https://static.wikia.nocookie.net/wutheringwaves/images/0/08/Hsin_Full_Sprite.png/revision/latest?cb=20261001060352" }
        ]
    },
    {
        id: "best-story",
        title: "Best Story",
        tileTopic: "Story",
        thaiTitle: "เนื้อเรื่องยอดเยี่ยม",
        type: "image",
        nominees: [
            { name: "คบเพลิงดาราใต้ทุ่งน้ำแข็ง", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/ArchiveView/T_ArchiveView_29.png" },
            { name: "ดวงดารานำทางสุดขอบฟ้า", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/ArchiveView/T_ArchiveView_31.png" },
            { name: "หมู่ดาวแห่งคืนวาน", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/ArchiveView/T_ArchiveView_36.png" },
            { name: "กมลนิมิตมายาลักษณ์", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/ArchiveView/T_ArchiveView_46.png" },
            { name: "ช่อดอกไม้แด่วันพรุ่งนี้", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/ArchiveView/T_ArchiveView_47.png" },
            { name: "ณ จุดที่แสงตะวันสาดส่อง", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/ArchiveView/T_ArchiveView_32.png" },
            { name: "ใต้ม่านราตรีที่หลอมละลาย", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/ArchiveView/T_ArchiveView_38.png" }
        ]
    },
    {
        id: "best-npc",
        title: "Best NPC",
        tileTopic: "NPC",
        thaiTitle: "ตัวละคร NPC ยอดเยี่ยม",
        type: "image",
        nominees: [
            { name: "ผู้ทอบัญชา", media: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdz29mx2JOp9ZYtdVowIHOWiIvSNkFCg-jZ6LklyL5gQ&s=10" },
            { name: "Nivora", media: "https://static.wikia.nocookie.net/wutheringwaves/images/4/45/NPC_Nivora.png/revision/latest?cb=20260314181302" },
            { name: "I.R.I.S.", media: "https://preview.redd.it/this-is-the-best-girl-in-wuwa-u-cant-change-my-mind-v0-o5bons60f4bg1.jpg?width=1080&crop=smart&auto=webp&s=6b02cab4d4f02ea7f9e06987b5204f3d98f93590" },
            { name: "Gyokuro", media: "https://static.wikia.nocookie.net/wutheringwaves/images/2/24/NPC_Gyokuro.jpg/revision/latest?cb=20260430203739" },
            { name: "Liangyu", media: "https://static.wikia.nocookie.net/wutheringwaves/images/4/4e/NPC_Lingfang.jpg/revision/latest?cb=20260726185549" },
            { name: "Liam", media: "https://pbs.twimg.com/media/HXcPZmaWwAAsjuO?format=jpg&name=large" },
            { name: "Grimm", media: "https://pbs.twimg.com/amplify_video_thumb/2122228317319462912/img/eOIKLhdo-Stn75wN.jpg" }
        ]
    },
    {
        id: "best-map-design",
        title: "Best Map Design",
        tileTopic: "Map Design",
        thaiTitle: "การออกแบบแผนที่ยอดเยี่ยม",
        type: "image",
        nominees: [
            { name: "สถาบันสตาร์ทอร์ช", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/MapExplore/T_MapExplore36110.png" },
            { name: "เส้นทางสตาร์เวิร์ด", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/MapExplore/T_MapExplore36102.png" },
            { name: "ป่าบียาร์เตอร์", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/MapExplore/T_MapExplore36106.png" },
            { name: "เศษซากแห่งความมืดบอด", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/MapExplore/T_MapExplore41004.png" },
            { name: "เทือกเขาฟางฉิง", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/MapExplore/T_MapExplore44002.png" },
            { name: "ขุนเขาเสวียนโยว", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/MapExplore/T_MapExplore44004.png" },
            { name: "แกนมายาข่ายสวรรค์", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/MapExplore/T_MapExplore46.png" }
        ]
    },
    {
        id: "best-boss-design",
        title: "Best Boss Design",
        tileTopic: "Boss Design",
        thaiTitle: "การออกแบบบอสยอดเยี่ยม",
        type: "image",
        nominees: [
            { name: "Reactor Husk", media: "https://static.wikia.nocookie.net/wutheringwaves/images/6/66/Reactor_Husk_Icon.png/revision/latest/scale-to-width/360?cb=20260106115724" },
            { name: "Sigillum", media: "https://static.wikia.nocookie.net/wutheringwaves/images/e/eb/Sigillum_Icon.png/revision/latest/scale-to-width/360?cb=20260205215406" },
            { name: "Nameless Explorer", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34026_UI.png" },
            { name: "Aleph-1's Creation", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34027_UI.png" },
            { name: "Thousand-Puppet Pavilion", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34031_UI.png" },
            { name: "Calamity Effigy", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34032_UI.png" },
            { name: "Suhsin the Inevitable", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34033_UI.png" }
        ]
    },
    {
        id: "best-boss-fight-gameplay",
        title: "Best Boss Fight gameplay",
        tileTopic: "Boss Fight Gameplay",
        thaiTitle: "เกมเพลย์การต่อสู้บอสยอดเยี่ยม",
        type: "image",
        nominees: [
            { name: "Voidworm", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34024_UI.png" },
            { name: "Sigillum", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34025_0_UI.png" },
            { name: "Denia", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34028_UI.png" },
            { name: "Aleph-1's Creation", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34027_UI.png" },
            { name: "Suhsin the Inevitable", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34033_1_UI.png" },
            { name: "Calamity Effigy", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34032_UI.png" },
            { name: "Thousand-Puppet Pavilion", media: "https://s3-storage-api.encore.moe/resource/Data/Game/Aki/UI/UIResources/Common/Image/IconMonsterHead/T_IconMonsterHead_34031_UI.png" }
        ]
    },
    {
        id: "best-vocal-in-game-ost",
        title: "Best Vocal In-Game OST",
        tileTopic: "Vocal In-Game OST",
        thaiTitle: "เพลงร้องประกอบในเกมยอดเยี่ยม",
        type: "youtube",
        nominees: [
            { name: "Unfinished Journey", youtubeId: "wiXzbkjuJao" },
            { name: "A Small Miracle", youtubeId: "bPS8Ii6Ef14" },
            { name: "When Snow Melts into Spring", youtubeId: "SOWVPmLS9Yg" },
            { name: "Unraveling of a Fantasy", youtubeId: "ifhr81AuYI4" },
            { name: "Moments Captured Among the Stars", youtubeId: "HszXyiAtBwo" },
            { name: "Hear the Wind Sing", youtubeId: "yA8jQc2KneE" },
            { name: "Moon Over a Thousand Peaks", youtubeId: "JKBHEKxndkE" }
        ]
    },
    {
        id: "best-story-ost",
        title: "Best Story OST",
        tileTopic: "Story OST",
        thaiTitle: "เพลงประกอบเนื้อเรื่องยอดเยี่ยม",
        type: "youtube",
        nominees: [
            { name: "Throttle Up", youtubeId: "1E7LHv5nBNo" },
            { name: "Voyaging Star's Farewell", youtubeId: "0HrdRGuF2Y8" },
            { name: "Homecoming Star from the Unbound", youtubeId: "7nwzaBOmiYc" },
            { name: "Heart of Lahai-Roi", youtubeId: "Gp0Jbhu0FWA" },
            { name: "Song of Xuanling", youtubeId: "jgWBRVy3uIg" },
            { name: "Moon's Voice Ends, Heart's Light Shines", youtubeId: "V85iC-i9Id4" },
            { name: "A Bouquet for Tomorrow", youtubeId: "fCBDEu6-B30" }
        ]
    },
    {
        id: "best-bgm-ost",
        title: "Best BGM OST",
        tileTopic: "BGM OST",
        thaiTitle: "ดนตรีประกอบฉากยอดเยี่ยม",
        type: "youtube",
        nominees: [
            { name: "The Sound of Midday Bells", youtubeId: "o9_4YO2B434" },
            { name: "Your Way Here", youtubeId: "QZKsyuWbv_o" },
            { name: "Nihility and Causality", youtubeId: "lb6ONWg8cgQ" },
            { name: "The Only Real World", youtubeId: "sRUkkaSHQgc" },
            { name: "Train to Slumberland", youtubeId: "Cajq7MG4OYw" },
            { name: "Happiness in Tiny Hands", youtubeId: "8rkIjvwr22c" },
            { name: "The Dawn That Sheds Its Blue", youtubeId: "IM_Cw37N3nU" }
        ]
    },
    {
        id: "best-boss-ost",
        title: "Best Boss OST",
        tileTopic: "Boss OST",
        thaiTitle: "เพลงประกอบบอสยอดเยี่ยม",
        type: "youtube",
        nominees: [
            { name: "Q.E.D", youtubeId: "2l9Q9Y-p_sc" },
            { name: "Let the Skies Boil", youtubeId: "1uBjA12ICOI" },
            { name: "Tomorrow, the Stars Halt", youtubeId: "g-HEYxeBroc" },
            { name: "Tainted Notes, Fractured Verses", youtubeId: "xLbktfUn-o4" },
            { name: "All Frequencies Detonated!", youtubeId: "k7fXPJatDSo" },
            { name: "To Bright Warm Gold", youtubeId: "pNS2StZLv8U" },
            { name: "Sword of Mortals", youtubeId: "xitX411-yX4" }
        ]
    },
    {
        id: "best-resonator-ep",
        title: "Best Resonator EP",
        tileTopic: "Resonator EP",
        thaiTitle: "เพลงประจำตัวละครยอดเยี่ยม",
        type: "youtube",
        nominees: [
            { name: "Lynae - Catch Me if You Can", youtubeId: "b3AG_ZZlhLg" },
            { name: "Aemeath - Paper Plane", youtubeId: "lla6KQIXGKg" },
            { name: "Sigrika - L!!!!ght", youtubeId: "FIEt1VxlDvs" },
            { name: "Denia - Decensus Ad Nihilum", youtubeId: "cuVADrQ3fQI" },
            { name: "Suisui - When Spring Returns", youtubeId: "wtk8NOzyX9s" },
            { name: "Jingran - No One Told Me", youtubeId: "x-94Q2zfinI" },
            { name: "Lily - Lily Grace", youtubeId: "hSSIe5SbksE" }
        ]
    },
    {
        id: "best-character-showcase",
        title: "Best Resonator Showcase",
        tileTopic: "Resonator Showcase",
        thaiTitle: "วิดีโอเปิดตัวตัวละครยอดเยี่ยม",
        type: "youtube",
        nominees: [
            { name: "Mornye - VERY FIRST STAR", youtubeId: "ziAGnHy-gUQ" },
            { name: "Aemeath — GRADUATION SHOW", youtubeId: "H8gGJgMvr9w" },
            { name: "Luuk Herssen — PUTRID TRUTH", youtubeId: "gF7Ff_YbU0E" },
            { name: "Hiyuki - LET THERE BE SNOW", youtubeId: "qUD2e2OS1zw" },
            { name: "Denia - Human Mimicry Protocol", youtubeId: "rtMnPOV3DO8" },
            { name: "Hsin - A DREAM'S END", youtubeId: "a3zMk49qpwI" },
            { name: "Lily - FORGET FEAR", youtubeId: "UsMJGfLeNiA" }
        ]
    },
    {
        id: "best-meme",
        title: "Best Meme",
        tileTopic: "Meme",
        thaiTitle: "มีมยอดเยี่ยมแห่งปี",
        type: "image",
        nominees: [
            { name: "Phibi chubi", media: "https://www.chibiwiki.com/img/wiki/responsive/fibi-3c7m-23b5d68c8c7d-320.webp" },
            { name: "Matasaburo Meme", media: "https://i.ytimg.com/vi/oYg_JzoHKpQ/frame0.jpg" },
            { name: "Potential Girl", media: "https://media.tenor.com/bn_WY8d8eDsAAAAe/chisa-wuwa-potential.png" },
            { name: "อมมั้ย", media: "https://scontent.fphs1-1.fna.fbcdn.net/v/t39.30808-6/641524387_122122715073005603_2392636816828414242_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFB38Cr0xsWDFRWTwqhV3S1HOHwGqqQkEsc4fAaqpCQS9v3IENwydwh8yJ7fGIdKxEDy3AmFqgvRlUb-4xvOlyK&_nc_ohc=sX1sYVlmd-4Q7kNvwGri-Gm&_nc_oc=Adp7vU7t6eAAXhA5uo9HsHfzkcb5O_W1pDWDMjwEhN4K7VyIbICa3q3GedJrAJUAcIk&_nc_zt=23&_nc_ht=scontent.fphs1-1.fna&_nc_gid=cgcN6Unh0FfxKQPgC2_C_g&_nc_ss=7b3a8&oh=00_AQV-4BCwM8MpKgnR52UBN9BJf7KH4HWpoP2klAK3D1XQcA&oe=6B202792" },
            { name: "Nivora… ท่าแปลกๆ", media: "https://i.redd.it/nxdmu8c4ndmg1.png" },
            { name: "Nounou", media: "https://preview.redd.it/phrolova-by-lunara-fawn-v0-e7ppulnshzef1.jpeg?width=507&format=pjpg&auto=webp&s=e55306d4067cbe0618f9a40971593a12012dca01" }
        ]
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CATEGORIES, GOOGLE_CLIENT_ID };
}
