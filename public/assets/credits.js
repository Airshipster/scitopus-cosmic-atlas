window.ATLAS_CREDITS = {
    corrections: [ {
        missionId: "voyager2",
        field: "events.saturn-flyby.date",
        before: "1981-08-05",
        after: "1981-08-25",
        sourceUrl: "https://science.nasa.gov/mission/voyager/planetary-voyage/",
        note: "NASA mission summary date; replaces a clear day-number typo in upstream.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "jwst",
        field: "agencies,countries",
        before: "Agency absent;United States/Europe",
        after: "NASA/ESA/CSA;United States/Europe/Canada",
        sourceUrl: "https://science.nasa.gov/mission/webb/key-facts-international/",
        note: "NASA identifies NASA as lead partner with ESA and CSA.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "jwst",
        field: "events.L2-orbit-insertion.date",
        before: "2022-01-23",
        after: "2022-01-24",
        sourceUrl: "https://science.nasa.gov/blogs/webb/2022/01/24/orbital-insertion-burn-a-success-webb-arrives-at-l2/",
        note: "NASA reports L2 insertion burn on January24.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "gaia",
        field: "outcome,endDate",
        before: "ongoing",
        after: "success;2025-03-27",
        sourceUrl: "https://www.esa.int/ESA_Multimedia/Images/2025/03/The_final_commands_are_sent_to_Gaia",
        note: "ESA final commands sent27March2025; operational mission complete.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "roman",
        field: "launchDate,outcome",
        before: "2027-05;planned",
        after: "2026-08-30;ongoing",
        sourceUrl: "https://www.nasa.gov/news-release/nasas-dark-universe-seeking-nancy-grace-roman-space-telescope-launches/",
        note: "NASA confirms30August2026launch and a three-month commissioning journey towardSun–EarthL2.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "wmap",
        field: "destination",
        before: null,
        after: "Sun–Earth L2",
        sourceUrl: "https://science.nasa.gov/mission/wmap/wmap-overview/",
        note: "NASA mission overview documents Sun–EarthL2 observations; upstream scopes record omits the science-orbit event.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "rosetta",
        field: "outcome,endDate",
        before: "ongoing;null",
        after: "success;2016-09-30",
        sourceUrl: "https://www.esa.int/Science_Exploration/Space_Science/Rosetta/Mission_complete_Rosetta_s_journey_ends_in_daring_descent_to_comet",
        note: "ESA confirms mission completion on 30 September 2016. Upstream global o is stale; all source part statuses are s and the final touchdown has an explicit eom marker.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "stereob",
        field: "outcome,operationalStatus,endDate",
        before: "ongoing;ongoing;null",
        after: "success;ended;2018-10-17",
        sourceUrl: "https://science.nasa.gov/mission/stereo/",
        note: "NASA records STEREO-B mission end on 17 October 2018. Last carrier contact was 23 September 2016; recovery support continued until 17 October 2018. Success denotes the completed scientific mission, not continued spacecraft operation.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "chandrayaan3",
        field: "outcome,component statuses",
        before: "ongoing;lander o/rover o/propulsion o",
        after: "unknown;lander success/rover success/propulsion status unconfirmed",
        sourceUrl: "https://www.isro.gov.in/Ch3_Propulsion_Module_moved_from_Lunar_orbit_to_Earth_orbit.html",
        note: "ISRO states all lunar mission objectives were met and the lander/rover operated for one lunar day. The propulsion module continued SHAPE observations in Earth orbit; the 2025 ISRO mission brochure also reports continued PM operation. Its status in October 2026 is not established, so overall operational status is unknown rather than ended or ongoing.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "juno",
        field: "events.2025-07-atmospheric-entry",
        before: "Past dated eom event",
        after: "Moved to supersededPlans; not treated as executed",
        sourceUrl: "https://science.nasa.gov/mission/juno/",
        note: "The NASA Juno page, updated 4 July 2026, labels Juno an active mission. Its upstream July 2025 atmospheric-entry plan was not an actual end event and is retained separately as a superseded historical plan.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "mmx",
        field: "launchDate,launchDateTime,outcome",
        before: "2026-10-10;null;planned",
        after: "2026-10-19;2026-10-19T19:41:03Z;ongoing",
        sourceUrl: "https://global.jaxa.jp/press/2026/10/20261020-1_e.html",
        note: "Official JAXA launch-result release confirms liftoff at 04:41:03 JST on 20 October 2026 and subsequent spacecraft separation/injection. JST is UTC+09:00, so the exact UTC instant is 19 October 2026 at 19:41:03. The base source snapshot remains 18 October; this correction was verified on 20 October.",
        verifiedDate: "2026-10-20"
    }, {
        missionId: "lisapathfinder",
        field: "endDate",
        previous: "2016-07-18",
        corrected: "2017-07-18",
        sourceUrl: "https://www.esa.int/ESA_Multimedia/Videos/2017/07/Lisa_Pathfinder_end_of_Mission",
        reason: "ESA confirms end of mission on 18 July 2017; upstream scope year is incorrect.",
        verifiedDate: "2026-10-21"
    }, {
        missionId: "kepler",
        field: "endDate",
        previous: "2018-10-23",
        corrected: "2018-10-30",
        sourceUrl: "https://science.nasa.gov/mission/kepler/in-depth/",
        reason: "Distinguish the final observation from NASA retirement announcement on 30 October.",
        verifiedDate: "2026-10-21"
    } ],
    provenance: {
        source: {
            name: "Solar System Exploration History",
            author: "Olaf Frohn",
            url: "https://ofrohn.github.io/diag.html",
            repository: "https://github.com/ofrohn/seh/tree/3e532f745efb46f84fc50c23f63c5b155fca615d",
            commit: "3e532f745efb46f84fc50c23f63c5b155fca615d",
            version: "1.6.41",
            snapshotDate: "2026-10-18",
            retrievedDate: "2026-10-20",
            correctionsVerifiedDate: "2026-10-21",
            files: [ "data/probes.js", "data/scopes.js", "data/objects.js", "data/common.js" ],
            license: "BSD-3-Clause",
            licenseFile: "assets/LICENSE.ofrohn.txt",
            statusNote: "Upstream snapshot at pinned commit 18 October 2026, with selected primary-source corrections verified through 21 October 2026. Source records include historical plans; uncorrected statuses are not independently verified live. Dates retain source precision; l+ expressions are not resolved. Routes and positions are schematic.",
            statusNoteRu: "Снимок источника от 18 октября 2026 с отдельными исправлениями, проверенными по первоисточникам до 21 октября 2026. В источнике есть исторические планы; остальные статусы не сверены в реальном времени. Даты и относительные выражения сохранены. Маршруты и положения схематичны.",
            catalogueUpdatedDate: "2026-10-21",
            lastAddedMissionIds: [ "kepler", "spitzer", "lisapathfinder" ]
        },
        datasetSummary: {
            missions: 356,
            events: 1953,
            corrections: 13,
            outcomes: {
                failure: 93,
                partial: 31,
                success: 139,
                ongoing: 51,
                unknown: 1,
                planned: 41
            }
        },
        assets: [ {
            path: "assets/probes/7k-l1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/7k-l1.png",
            bytes: 14245,
            sha: "ad7375be0af63ff18ecc3b7c3f8d46bbebe1bc35",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/7k-l1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/7k-l1s.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/7k-l1s.png",
            bytes: 15745,
            sha: "729705a0121508a59006daa7437ac85800dd3c3e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/7k-l1s.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/7k-lok.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/7k-lok.png",
            bytes: 14953,
            sha: "a8d6d8c8b978b0bd4afe70e27101a6bb7bea4f06",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/7k-lok.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ace.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ace.png",
            bytes: 11457,
            sha: "e27a301c0931cbb330d5705f1682a3b7adf01c63",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ace.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/aditya-l1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/aditya-l1.png",
            bytes: 16889,
            sha: "8a3bbae8cbacd2fd0900fc6424a283619dfef04e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/aditya-l1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/akatsuki.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/akatsuki.png",
            bytes: 11592,
            sha: "b3310816c0ff9cc1143560b4df1571aee53520e8",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/akatsuki.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo-csm-lm.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo-csm-lm.png",
            bytes: 10379,
            sha: "b65dad7bf0296cfa8d82c0fb36a72c79675d8cf1",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo-csm-lm.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo-csm.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo-csm.png",
            bytes: 7807,
            sha: "1de646d4f510f4192eb0c6182d7a451959305cc1",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo-csm.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo10.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo10.png",
            bytes: 30326,
            sha: "ffdf012b30e0bbfe8ac4a40c4682fe8ef75e5343",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo10.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo11.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo11.png",
            bytes: 26965,
            sha: "3b654349570ec3483be24ec412e38b3bbb47f363",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo11.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo12.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo12.png",
            bytes: 31328,
            sha: "6617346914fd670739d84a3f3740d8ec0a91dfa3",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo12.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo13.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo13.png",
            bytes: 29971,
            sha: "7a9056256216744ef3ed2faecf1143a5474782f7",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo13.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo14.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo14.png",
            bytes: 28147,
            sha: "ec9a8f1a58efe94ded75f6303ef939688420884b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo14.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo15.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo15.png",
            bytes: 34028,
            sha: "c2c54fe9400495759dd00fb96c3bee81fe5f9e3c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo15.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo16.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo16.png",
            bytes: 36365,
            sha: "02420530763458aa6d2a6bac3bdecd9ba84c9527",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo16.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo17.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo17.png",
            bytes: 35931,
            sha: "829ae73b6f30a3bbed62567a545304c8e01cc86e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo17.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo7.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo7.png",
            bytes: 21753,
            sha: "ebd233efb538f7d1ee5128487379a34a4b8e8dfc",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo7.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo8.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo8.png",
            bytes: 22049,
            sha: "4741a9b7dd52c1049f8bd1cb1a5119791139fbcb",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo8.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/apollo9.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo9.png",
            bytes: 36610,
            sha: "95c28444c287d0540813113745fe8c24632d2cbf",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/apollo9.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/argomoon.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/argomoon.png",
            bytes: 9733,
            sha: "d9f8e3ca831484b4fc0e7c0be80b9323558d30f8",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/argomoon.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/artemis.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/artemis.png",
            bytes: 8138,
            sha: "895653d43cd9a179960b40598976a7c5a3526d7b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/artemis.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/artsat2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/artsat2.png",
            bytes: 12286,
            sha: "e6dd1c713f25de20c450e6706f584b8e112242cd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/artsat2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/asiasat3.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/asiasat3.png",
            bytes: 8496,
            sha: "7a0a37e569e5765be1ed1ac9a492fb411718a937",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/asiasat3.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/beagle.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/beagle.png",
            bytes: 22602,
            sha: "713baf5986b513fb2854970bbbd3618c69d40a10",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/beagle.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/bepicolombo-mmo.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/bepicolombo-mmo.png",
            bytes: 5361,
            sha: "7e22d623c054765a6193d585dd970dacb065aa4a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/bepicolombo-mmo.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/bepicolombo-mpo.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/bepicolombo-mpo.png",
            bytes: 17482,
            sha: "8b9d8f3d80cc665fa365872e9845911caab43b25",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/bepicolombo-mpo.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/bepicolombo.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/bepicolombo.png",
            bytes: 12380,
            sha: "24096d9cbd4d158ca249450896cfdb00ddef17dd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/bepicolombo.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/beresheet2-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/beresheet2-l.png",
            bytes: 11781,
            sha: "2557f69788b14417d7d26f4af7e5a7ce090a4824",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/beresheet2-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/beresheet2-o.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/beresheet2-o.png",
            bytes: 21807,
            sha: "c520d98ee02cee00696faccd88a2fc7560507925",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/beresheet2-o.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/biosentinel.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/biosentinel.png",
            bytes: 15103,
            sha: "d9f3cfdf78fb79bc3f9b75e55ccd3898f546cf27",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/biosentinel.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/blueghost.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/blueghost.png",
            bytes: 21092,
            sha: "4956178746adae259f941211e532bc2baa7b7d00",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/blueghost.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/cadre.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/cadre.png",
            bytes: 18247,
            sha: "0d0d1a4069beaca63a6f5da3c62c73690d2b545b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/cadre.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/capstone.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/capstone.png",
            bytes: 10266,
            sha: "657f1359b130fc4c96ad9ddbb8c26ec55cab8089",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/capstone.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/carruthers.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/carruthers.png",
            bytes: 28176,
            sha: "087d1c9019164bf50dcae8af41d3f827fa3fce84",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/carruthers.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/cassini2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/cassini2.png",
            bytes: 26520,
            sha: "1b67da1ef927efdb51e162b5e420da933449b631",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/cassini2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chandrayaan-mip.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan-mip.png",
            bytes: 30821,
            sha: "392b1db2dda75e2f5cb2e66db085e4e2756bc5ea",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan-mip.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chandrayaan1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan1.png",
            bytes: 15009,
            sha: "487eff9d2b1a497fd03bdb896bee1c5115687367",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chandrayaan2-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan2-l.png",
            bytes: 22011,
            sha: "5fc03ff92d18d2f2e7d875aca91f845d258f36d5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan2-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chandrayaan2-o.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan2-o.png",
            bytes: 24009,
            sha: "e85d088a67140f627ed73d8b0f399fa6d6fe3be7",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan2-o.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chandrayaan2-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan2-rv.png",
            bytes: 16994,
            sha: "faf0b26ed1dfb8fe86f89811f3d7f5a119a4a1bd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chandrayaan2-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e1.png",
            bytes: 7210,
            sha: "45041d949c05f1deace0d9d8983eef589876a48f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e2.png",
            bytes: 7740,
            sha: "ea7c6efaf56bf35c3e4bf57dbd492f47a753690d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e3-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e3-l.png",
            bytes: 19964,
            sha: "8e756f060a9f00ee4dceef347134b1357083f48b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e3-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e3-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e3-rv.png",
            bytes: 14040,
            sha: "d89af868895e6c38a3aa5b84916b02c875f329e7",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e3-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e4-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e4-l.png",
            bytes: 13597,
            sha: "e3b9b5957d94dd04e241c5794293efe4144a864b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e4-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e4-relay.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e4-relay.png",
            bytes: 13781,
            sha: "ff223600c47f277b5befcb9ddefece70f4660f2f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e4-relay.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e5.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5.png",
            bytes: 17257,
            sha: "d22bedd081fe3007548ca2ba708386d1912f1deb",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e5l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5l.png",
            bytes: 27037,
            sha: "09c7a57dc4c17411676e3c8c7b4e81c470b56195",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e5sr.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5sr.png",
            bytes: 19810,
            sha: "d720329c48c3c7fac276d915e0d8b0a7cf5bf32f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5sr.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e5t1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5t1.png",
            bytes: 9345,
            sha: "c0d97dcf7769ec1c48a90df2c83d98bd270c228e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e5t1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/chang-e7.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e7.png",
            bytes: 18437,
            sha: "39939a36de8a82caebdb74f05263d94c05b2d9d6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/chang-e7.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/clementine.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/clementine.png",
            bytes: 16880,
            sha: "3c05382163944db9d1a338fd5bd1effa0bc2609f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/clementine.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/comet-interceptor-b1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/comet-interceptor-b1.png",
            bytes: 20378,
            sha: "e6c46ac043cffaf387c221461a355fb260890857",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/comet-interceptor-b1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/comet-interceptor-b2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/comet-interceptor-b2.png",
            bytes: 9524,
            sha: "6b2ab491d738af79ca318558b3944b485a6c7881",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/comet-interceptor-b2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/comet-interceptor.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/comet-interceptor.png",
            bytes: 11936,
            sha: "3ae2eb16227089460a2ea0e2185089ae2dccc4b9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/comet-interceptor.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/contour.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/contour.png",
            bytes: 34557,
            sha: "f6811076e3aeb3dbafd2220a81196b8c53a0e393",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/contour.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/curiosity.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/curiosity.png",
            bytes: 12373,
            sha: "eb912a7f96ba1ac1262d21af0abe0364afe21baf",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/curiosity.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/cusp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/cusp.png",
            bytes: 29621,
            sha: "5dd27169c80cecd0e8c38f6da09029f032c3aec1",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/cusp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/danuri.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/danuri.png",
            bytes: 10134,
            sha: "6b0a0aa791b94d0e7d53cba24ae5fefd5ecc574f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/danuri.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/dart.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dart.png",
            bytes: 6583,
            sha: "74d34849c3b0d4517af26b05a8fa6825d04844ce",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dart.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/davinci.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/davinci.png",
            bytes: 24085,
            sha: "36610416362db4823cd67259daadf8f3d9e0113c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/davinci.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/dawn.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dawn.png",
            bytes: 13776,
            sha: "add456b55edf27cccb5492eba247643bde52f298",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dawn.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/deep-impact.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/deep-impact.png",
            bytes: 24411,
            sha: "32a81aad1659aa7cbd6ff7b6bdd7c850f918681a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/deep-impact.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/destinyplus.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/destinyplus.png",
            bytes: 11643,
            sha: "ba2f224bcffb0d7192d450e1573ac235c2d1b569",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/destinyplus.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/dii.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dii.png",
            bytes: 21323,
            sha: "9773bf08874a35453f60b128e948bcb575ce2eb8",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dii.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/dragonfly.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dragonfly.png",
            bytes: 13438,
            sha: "2283d7a0451a596620a3459b25a247c87ea8e584",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dragonfly.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/dro-ab.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dro-ab.png",
            bytes: 8744,
            sha: "91b3e602a5a610fb09afddcfddd80e23124fa12c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dro-ab.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ds1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ds1.png",
            bytes: 9503,
            sha: "12efab7152beb112ae83abef5f35a953d3f1d583",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ds1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ds2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ds2.png",
            bytes: 14074,
            sha: "0dfca7f4e25fd64c400c88ab57d13ddc038a77fc",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ds2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/dscovr.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dscovr.png",
            bytes: 19300,
            sha: "185f253be9700e9ca7806f330e6f19322858ba5a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dscovr.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/dslwp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dslwp.png",
            bytes: 7529,
            sha: "2229f77191ed8da408cbd09a4d513b01f0a13397",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/dslwp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/emm-hope.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/emm-hope.png",
            bytes: 8659,
            sha: "b80d66e975fbac0af91780a551e3ad4f75f2f8f3",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/emm-hope.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/envision.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/envision.png",
            bytes: 7622,
            sha: "baa968cdc9df283542957b5f4f3b561cbb56e2d9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/envision.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/equuleus.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/equuleus.png",
            bytes: 8516,
            sha: "a65f6025afa763023de048f28e2d54e9a52355a3",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/equuleus.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/escapade.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/escapade.png",
            bytes: 9961,
            sha: "fc3d8c6b506d82b1bdbf072f5a5b945bf368f124",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/escapade.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/euclid.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/euclid.png",
            bytes: 17745,
            sha: "4c3dd8b803b99e33aaa835b282d57a7b94f0311b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/euclid.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/europaclipper.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/europaclipper.png",
            bytes: 7567,
            sha: "b8ffa2c162cd33054393d09d37f548178ffc051b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/europaclipper.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/exomars-edm.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/exomars-edm.png",
            bytes: 16389,
            sha: "e31383f47553538d36ca4e0c4cc803c8200d98e5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/exomars-edm.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/exomars-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/exomars-rv.png",
            bytes: 11138,
            sha: "eef81b606305699440e4e0fc66ce637725fc650f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/exomars-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/exomars-tgo.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/exomars-tgo.png",
            bytes: 11706,
            sha: "192df6ed20c9f3f8a2de98c62fa6ab7e17680d8a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/exomars-tgo.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/flip.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/flip.png",
            bytes: 25146,
            sha: "c63003c18e50965602749113fd23f33c12733e2d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/flip.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/fobos-hp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/fobos-hp.png",
            bytes: 18574,
            sha: "cab3533ef9c0557698da2470f598ec32d26dfa2b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/fobos-hp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/fobos1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/fobos1.png",
            bytes: 18969,
            sha: "078966ade3c65d38d739c49dd5ac6470b385b7d1",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/fobos1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/fobos2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/fobos2.png",
            bytes: 13299,
            sha: "166d2abbd5b5503103df8b681eb7db96873c7ba5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/fobos2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/gaia.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/gaia.png",
            bytes: 24415,
            sha: "c595b58d3f107f314b4796688d369f78932d28a9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/gaia.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/galileo-dp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/galileo-dp.png",
            bytes: 25730,
            sha: "1a2153acf2f62bfea05b1e11de3b1d299aaa0fad",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/galileo-dp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/galileo.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/galileo.png",
            bytes: 21675,
            sha: "bd0b859b35b33c33a139fd1a05ebaf8df57438e9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/galileo.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/genesis-src.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/genesis-src.png",
            bytes: 5363,
            sha: "34ffe52f3b16446b54ca6cd4c004614d8f9f031f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/genesis-src.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/genesis.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/genesis.png",
            bytes: 21171,
            sha: "a681ba014b3a84ce33571a8f0e0bdd0fc757fb50",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/genesis.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/giotto.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/giotto.png",
            bytes: 21675,
            sha: "015531352119f98b13cba89f5b9e770b091b82e0",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/giotto.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/grail.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/grail.png",
            bytes: 17013,
            sha: "2841c9d31a62f5fdf1e14e64bb2c7068dabbab1b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/grail.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hakuto-r.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hakuto-r.png",
            bytes: 10223,
            sha: "176e01c26b1d24c24700b60bcecde5ee14c993a3",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hakuto-r.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hayabusa-srp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hayabusa-srp.png",
            bytes: 16798,
            sha: "8087be833315ac9242566bd50a226c15213d2090",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hayabusa-srp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hayabusa.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hayabusa.png",
            bytes: 15832,
            sha: "34b665609427ed4804d3fb3730cd8febacd81961",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hayabusa.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hayabusa2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hayabusa2.png",
            bytes: 10380,
            sha: "5ef4d7857cd67e0f321314b12a988c2f37c20fb1",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hayabusa2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/helios.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/helios.png",
            bytes: 10637,
            sha: "fe81719133326f91711fedf9d8fc8400ee8f4aca",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/helios.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hera-juventas.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hera-juventas.png",
            bytes: 6074,
            sha: "adfc1ffbadc3c7d13d7e878ac41638e59cc2c1f6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hera-juventas.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hera-milani.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hera-milani.png",
            bytes: 13157,
            sha: "4c217252ac7dff475286b452f229dec16d9a905e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hera-milani.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hera.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hera.png",
            bytes: 9833,
            sha: "cc53d5d97b1108442b150969c6e6412917181a98",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hera.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/heracles-lde.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/heracles-lde.png",
            bytes: 16476,
            sha: "102652cd506ca7fc69d1789f56feacd526568610",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/heracles-lde.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/heracles-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/heracles-rv.png",
            bytes: 9226,
            sha: "e43b07da41ba871af13dfdd6ad9b496a17c4b4a5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/heracles-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/heracles.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/heracles.png",
            bytes: 9751,
            sha: "60dcc38d83a8e438f777e84deb84f7c992623f02",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/heracles.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/herschel.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/herschel.png",
            bytes: 22587,
            sha: "9a71eed530d628ceb2aafdbd78dfb87fa8087fc2",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/herschel.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hiten-op.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hiten-op.png",
            bytes: 29564,
            sha: "e35a2d3d54a193db1f7aaa07c4ab70a57e6411d6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hiten-op.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/hiten.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hiten.png",
            bytes: 22944,
            sha: "9df08e315b95c18c69045d195a0efffb7c08e210",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/hiten.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/huygens.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/huygens.png",
            bytes: 21854,
            sha: "9a17548a751a161df8c714ed9ae8ac2ae2231699",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/huygens.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/icecube.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/icecube.png",
            bytes: 4422,
            sha: "e1d03dd150a0e8dda9fa3ca8fe64b99698774824",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/icecube.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ihab.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ihab.png",
            bytes: 10999,
            sha: "efbba3921a64bc860c235ff4c7aaa697dd26768e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ihab.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ikaros.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ikaros.png",
            bytes: 22192,
            sha: "83cb032be4378381c9368678968ba5dfb44ef49a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ikaros.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/imap.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/imap.png",
            bytes: 13268,
            sha: "6abdbcae4f749ac5fe8443ca1505af5d6a64a5c1",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/imap.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/imp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/imp.png",
            bytes: 7267,
            sha: "1fabe1481e8e4b11e8f5990074e0e68c115994b5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/imp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ingenuity.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ingenuity.png",
            bytes: 8657,
            sha: "b5ceba9d3c76c915f3afd9b238d6932f68b17c43",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ingenuity.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/insight.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/insight.png",
            bytes: 13327,
            sha: "d1126c0a91c8a949c48d6753a2a5109af2f419cf",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/insight.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/isee3-reboot.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/isee3-reboot.png",
            bytes: 35405,
            sha: "fd9840ec309810eb8d15f799c39f4a97711e2773",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/isee3-reboot.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/isee3.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/isee3.png",
            bytes: 15080,
            sha: "861cf444c79c2f4a6c4125bf4a6826f4e9144f38",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/isee3.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/juice.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/juice.png",
            bytes: 20197,
            sha: "f6f6673bc762eb76e00f6321fbbb585bacec3eea",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/juice.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/juno.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/juno.png",
            bytes: 11757,
            sha: "7cec5c959d40b5e8936dfbcacec70786148f9e54",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/juno.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/kaguya-i.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/kaguya-i.png",
            bytes: 26898,
            sha: "926a1044f4a8634fd69751daeacc71c078796881",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/kaguya-i.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/kaguya.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/kaguya.png",
            bytes: 14164,
            sha: "e3aacb0ea1f4a74e87cbcb45e724bb25534e1d3d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/kaguya.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ladee.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ladee.png",
            bytes: 22287,
            sha: "d44c39d1bc72f40978aa10a8ffed20cc2c9a493d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ladee.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lcross.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lcross.png",
            bytes: 10017,
            sha: "3b1e4261d514cc88dc16f5fdf89b68de05afc9e6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lcross.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/licia.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/licia.png",
            bytes: 8649,
            sha: "a2b68812d3c54a2d1f9ded67598eb047602cc86e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/licia.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lro.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lro.png",
            bytes: 23486,
            sha: "07737bbcf532aa787a4f35429b0f44748a98b9fc",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lro.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lucy.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lucy.png",
            bytes: 40533,
            sha: "87278df841e08746cf8f9973aa570f94305457d6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lucy.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e1.png",
            bytes: 8826,
            sha: "731fd04bec9b44787c9cdbd49ce92d40085d54bf",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e1a.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e1a.png",
            bytes: 6686,
            sha: "a65bf6be2d23b09da535a204817a7f8103593b9c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e1a.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e3.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e3.png",
            bytes: 17680,
            sha: "f0f04d577cb81ab67de45dbdc1db793b046e7db9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e3.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e6.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6.png",
            bytes: 14584,
            sha: "c18a1c18cd306b531bb890151990091528538c22",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e6lf.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6lf.png",
            bytes: 15037,
            sha: "4369250eed78f59e77491a66c3ed1607bd39a10e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6lf.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e6m.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6m.png",
            bytes: 11327,
            sha: "ed286cc8139e08b76b47717702ee2ceb41aada79",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6m.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e6p.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6p.png",
            bytes: 9745,
            sha: "a871ce41ca4979fba301cd0be17c5dfd401ca553",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6p.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e6s-cr.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6s-cr.png",
            bytes: 19765,
            sha: "0a87ae1836b9a9894a5385bdcea0709130de0f4a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6s-cr.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e6s.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6s.png",
            bytes: 12303,
            sha: "86fc8400a3d09e4e15fb73338fdcda5edecf9cfd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e6s.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e85-src.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85-src.png",
            bytes: 14498,
            sha: "f6d39f5201695f0769e6f51f401e7fecc39bd8ea",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85-src.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e85.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85.png",
            bytes: 19521,
            sha: "866ebcde3d200748a2f966790a0ee2c900ba9c20",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e85m.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85m.png",
            bytes: 25591,
            sha: "2a87ca55812dd9adc47cf083bf0ec56a7f884a94",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85m.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e85p.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85p.png",
            bytes: 13892,
            sha: "55f51efda3d3e371b29feb05a15df092d739f7fe",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e85p.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna-e8ls.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e8ls.png",
            bytes: 15282,
            sha: "4976f875ea057cf765deb4dcd4664a83c4304598",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna-e8ls.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna25.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna25.png",
            bytes: 21094,
            sha: "3f1bc2f878b2d6194050c6d921759505c4d3ddd9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna25.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/luna26.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna26.png",
            bytes: 12821,
            sha: "a00559511e21f7e4c37784425dd5b6058901b9d0",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/luna26.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunahmap.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunahmap.png",
            bytes: 12231,
            sha: "89a264b6fde9d8f46affe252f52fb62992e0e304",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunahmap.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunar-flashlight.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-flashlight.png",
            bytes: 21265,
            sha: "a0a631c6da3c09a9b9ad5f3d787bea0f8d6f6757",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-flashlight.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunar-pathfinder.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-pathfinder.png",
            bytes: 19495,
            sha: "fd2756110fcb92784671a730b2d7ef14a0de3e9d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-pathfinder.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunar-prospector.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-prospector.png",
            bytes: 8810,
            sha: "2a923e32988bb9bbd0434a57a39f4d8291a8637a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-prospector.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunar-trailblazer.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-trailblazer.png",
            bytes: 13321,
            sha: "9af43bb3fa8fbe3643c8f51d31c334727f6b844a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunar-trailblazer.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunarorbiter.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunarorbiter.png",
            bytes: 11051,
            sha: "cf61b3ad13283cd5d4d0ebf95f59a448071230bd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunarorbiter.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunir.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunir.png",
            bytes: 19175,
            sha: "0a89c15fb4482483ab5539cc5953e69cc4b40df2",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunir.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunokhod-lander.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunokhod-lander.png",
            bytes: 12407,
            sha: "9175bd921ec76b4343575d6c71ed43dfca6f624d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunokhod-lander.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunokhod.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunokhod.png",
            bytes: 12835,
            sha: "8817bc84d2e000b20a73d7284ede97a4835365e0",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunokhod.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lunokhod2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunokhod2.png",
            bytes: 11527,
            sha: "8ee831ef7c717b8720e190f4d89bbe25b6dc49af",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lunokhod2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lupex-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lupex-l.png",
            bytes: 14113,
            sha: "8dc8110db49bf5b6ef6bd7bb971e064e7cc8591c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lupex-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/lupex-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lupex-rv.png",
            bytes: 9337,
            sha: "e213fe5d153b0a580df657aa0b27387f53784163",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lupex-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/magellan.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/magellan.png",
            bytes: 19147,
            sha: "bd395905ab61fa37525802149e10ea5fa39b82e4",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/magellan.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mapp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mapp.png",
            bytes: 14962,
            sha: "6b5f7a135e7e48c129387501558835e6a9a8a9c7",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mapp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/marco.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/marco.png",
            bytes: 11740,
            sha: "d83be92c1e557bd6327e934ea65bbe52743a025e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/marco.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mariner1-2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner1-2.png",
            bytes: 16443,
            sha: "12625ba732fedd1f2817e29a10638bb54226eb54",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner1-2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mariner10.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner10.png",
            bytes: 16311,
            sha: "2d0e3ecb3e5fb99a55726efef50521ff11406799",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner10.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mariner3-4.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner3-4.png",
            bytes: 6514,
            sha: "f3749a13f0c91f74546e7ea61570693baf696a88",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner3-4.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mariner5.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner5.png",
            bytes: 9919,
            sha: "4602625252f79afe35311c86872ed11c092e0018",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner5.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mariner6-7.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner6-7.png",
            bytes: 16591,
            sha: "b092113df4f4a444f4d2327c56e172bf4395e8fc",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner6-7.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mariner9.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner9.png",
            bytes: 9604,
            sha: "1b6c261543023fe982b0fd97b44916809619249f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mariner9.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-1m.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-1m.png",
            bytes: 22604,
            sha: "53abeca2253ae65a833d146bd7a28c256abf365c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-1m.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-2mv3.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-2mv3.png",
            bytes: 23532,
            sha: "8767cf6941a1d7beff3096cea123d0728a23e8ea",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-2mv3.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-2mv4.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-2mv4.png",
            bytes: 24879,
            sha: "4f4236702f5a2b4e55ebd08fad48b82dd7127b61",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-2mv4.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-express.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-express.png",
            bytes: 13372,
            sha: "3dd213617d46098d536bfe386cd5be7dc486c92e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-express.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m69.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m69.png",
            bytes: 16798,
            sha: "870eae572df8f0b8e79bdc4e559595a1c2965db3",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m69.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m71p-dp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71p-dp.png",
            bytes: 18716,
            sha: "219c61f08903c86878a481f9001354b6bc9f0c46",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71p-dp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m71p-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71p-rv.png",
            bytes: 21690,
            sha: "9681cd74f4c5bbfd1255b1d210248cf0921b9fa9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71p-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m71p.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71p.png",
            bytes: 19932,
            sha: "dbe8ec6c13f944bba759abd04454f88a67f62227",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71p.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m71s.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71s.png",
            bytes: 15330,
            sha: "d56cf29232b8e6d21dc083c627a9f94655115836",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m71s.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m73l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m73l.png",
            bytes: 22665,
            sha: "92fb01c764606dfb9d53178f1c768d58e8202da7",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m73l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m73p.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m73p.png",
            bytes: 7261,
            sha: "5869d87ec74510e7623b0d06331808d94f73af37",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m73p.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-m73s.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m73s.png",
            bytes: 11850,
            sha: "928aa57e9e4b6327fea3c245ef558fd50c607c45",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-m73s.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars-odyssey.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-odyssey.png",
            bytes: 12824,
            sha: "7059c58ed0eca146d706977fed7c3c1d99762c1c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars-odyssey.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars2020.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars2020.png",
            bytes: 17856,
            sha: "b59d77f4c02a56565316a1ec2ec5c7de031d3145",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars2020.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mars96.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars96.png",
            bytes: 13125,
            sha: "0f8625dc68ea1bc86df82e92536c8f63b8d2f59f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mars96.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/marsobserver.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/marsobserver.png",
            bytes: 13390,
            sha: "31eaee1df42f3598349a0a920c60c976c5c5ac0a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/marsobserver.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/marspf.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/marspf.png",
            bytes: 19491,
            sha: "060e053fd81a6926a705baaf0f53e842306d2b75",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/marspf.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mascot.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mascot.png",
            bytes: 26957,
            sha: "50b139235080bd18fdfb1663eb6931e9fb013451",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mascot.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/maven.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/maven.png",
            bytes: 21200,
            sha: "0e233942b36d05e7010fc53d33f5bbb583ffd0e5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/maven.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mbre.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mbre.png",
            bytes: 16817,
            sha: "d02f41066d001495a7e95a3c65b2aa9fc1cec8f3",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mbre.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mco.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mco.png",
            bytes: 23471,
            sha: "846db502e8a7ae106c4dde0f713b691baa2bb79e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mco.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mer.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mer.png",
            bytes: 22366,
            sha: "132ac29afc83b936a584d6cd844e8980e5e241aa",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mer.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/messenger.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/messenger.png",
            bytes: 17771,
            sha: "e3eb3b799466a971e9da13e718ba62ee816dcdf0",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/messenger.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mgrso-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mgrso-l.png",
            bytes: 13547,
            sha: "5ad9a2f450962b5b1c7c75c0a44813bbadbf0aa7",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mgrso-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mgrso.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mgrso.png",
            bytes: 9950,
            sha: "b8299601510d71ce8ed37ce16653558386a51d6d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mgrso.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mgs.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mgs.png",
            bytes: 14583,
            sha: "6f7809db097e0e5853d262f97803e15523a69a3e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mgs.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/micronova.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/micronova.png",
            bytes: 15535,
            sha: "02952f50f243b04e0f6aa79075232856dec83974",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/micronova.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/minerva2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/minerva2.png",
            bytes: 18863,
            sha: "250cee2d709c6434673318643c2886b1f3a1d567",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/minerva2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mmx-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mmx-rv.png",
            bytes: 20069,
            sha: "ed347d83ea230e058945b044579db3723771810c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mmx-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mmx.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mmx.png",
            bytes: 20057,
            sha: "2ede209bb0d31a2f9aefa3ec00122c89cbf8063c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mmx.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mobm.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mobm.png",
            bytes: 11180,
            sha: "9159a5cb67b690f24ae41897266bccddd8ce4372",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mobm.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mom.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mom.png",
            bytes: 18034,
            sha: "ed3244f136aba2a1db287b1fc9a0ec3fdf7b64b9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mom.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mpl.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mpl.png",
            bytes: 18230,
            sha: "6e83b701c8e0e8e2c375ee3a1e1b6d99cb595d16",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mpl.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/mro.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mro.png",
            bytes: 14422,
            sha: "ae6aaa37d2edefd93d9352fab9e970840069c9c8",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/mro.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/nea-scout.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/nea-scout.png",
            bytes: 9842,
            sha: "1eac19a27499df54208fa0e700e2b630c353c8bf",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/nea-scout.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/near.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/near.png",
            bytes: 19731,
            sha: "88faf33a9e5b6f6de0447f2eaf5732bd401df8aa",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/near.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/neosm.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/neosm.png",
            bytes: 9225,
            sha: "981c44b0bf6cf646b0d9455032d70a70fb5607ca",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/neosm.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/new-horizons.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/new-horizons.png",
            bytes: 18779,
            sha: "6e0d2cb084adc94fb7342a7578f16501d92621bd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/new-horizons.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ngrst.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ngrst.png",
            bytes: 13402,
            sha: "ad9e38f89c767fed5d73107fea4af09123941e5a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ngrst.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/novac.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/novac.png",
            bytes: 19956,
            sha: "4007b74f50dd8c893b9c288c91bdfd0d5195e499",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/novac.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/nozomi.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/nozomi.png",
            bytes: 15794,
            sha: "91c0f727f2a5d4a5e281fca03a4ceb40e66e0c7f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/nozomi.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/omotenashi.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/omotenashi.png",
            bytes: 22488,
            sha: "4850f64fff97aaa0ae7cc8f42da9c0d87e1cbd15",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/omotenashi.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/orel.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/orel.png",
            bytes: 10709,
            sha: "ccc82002ce368924fec3b2b58429f899e4fb635d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/orel.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/orion-eft1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/orion-eft1.png",
            bytes: 8727,
            sha: "88e98297d3465ffc61ef73e2b33a5a3726b726fd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/orion-eft1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/orion.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/orion.png",
            bytes: 13977,
            sha: "23960d733e4fad4875638663fe1e654c7cb211cf",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/orion.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/osirisrex-src.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/osirisrex-src.png",
            bytes: 18369,
            sha: "09e3438b0a17abad5b4279e182159cae2792f9da",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/osirisrex-src.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/osirisrex.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/osirisrex.png",
            bytes: 17056,
            sha: "379105b73a233628e31e288a37ad9c81a1eba8df",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/osirisrex.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pegasus.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pegasus.png",
            bytes: 6986,
            sha: "f96c094a4dff43a39d4486f88f123cc577895721",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pegasus.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/peregrin.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/peregrin.png",
            bytes: 23672,
            sha: "d472dbf2659ba25cd7fff221866df53cc56858af",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/peregrin.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/philae.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/philae.png",
            bytes: 10788,
            sha: "3af79e1b6e0be95f6aab3874d8de3d151187b700",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/philae.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/phobos-grunt.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/phobos-grunt.png",
            bytes: 20368,
            sha: "6f1e5d5ecb46cce7ea3c8a0851d1216ed75d267d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/phobos-grunt.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/phoenix.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/phoenix.png",
            bytes: 9614,
            sha: "07fe1e8d095c185df4bbb6170e0aafc5d6a613c6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/phoenix.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer-able.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-able.png",
            bytes: 8189,
            sha: "54643836dddefc53e141b4dbe01ba703eac82b4e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-able.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer-p3.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-p3.png",
            bytes: 8049,
            sha: "be78a78c23f89fcdd9fd58201733ffb4486e6601",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-p3.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer-plaque.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-plaque.png",
            bytes: 3680,
            sha: "26ec608cccfd9dd9a861d89180125db0764949b0",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-plaque.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer-venus-o.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-venus-o.png",
            bytes: 10859,
            sha: "5f272609316ca5aa56b15017ca8cc5b10f23139f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-venus-o.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer-venus-p.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-venus-p.png",
            bytes: 26864,
            sha: "90c42c06855b199fa846b28873470865def2be59",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer-venus-p.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer10-11.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer10-11.png",
            bytes: 13695,
            sha: "5543ecc3b7997e2cf8acc8903f4f47c7f5828043",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer10-11.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer3-4.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer3-4.png",
            bytes: 11788,
            sha: "3e7f8f01f481a2d0cf84469637dff5fbd96f7cfa",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer3-4.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer5.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer5.png",
            bytes: 7033,
            sha: "13faa1dbba46a004851c7e7624144ae7122f6c4a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer5.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/pioneer6-9.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer6-9.png",
            bytes: 12789,
            sha: "2fc5af4eaa4958026f7f1860cda46f03d4fae9ae",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/pioneer6-9.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/planck.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/planck.png",
            bytes: 18809,
            sha: "1510be006ccb0205ca120808898d5502a6657da5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/planck.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/procyon.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/procyon.png",
            bytes: 17606,
            sha: "205c409880bff826543473a7a3d0f86e58e2f931",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/procyon.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/psyche.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/psyche.png",
            bytes: 16409,
            sha: "61cadf52f20f5316721671c66694f485c7408665",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/psyche.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/rae-b.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rae-b.png",
            bytes: 6283,
            sha: "1d1b5b142d2e908d683dafebf834b0b32f84d0fb",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rae-b.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ranger1-2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ranger1-2.png",
            bytes: 9767,
            sha: "82f706bdf1ed15882372f64dfb5596486c032431",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ranger1-2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ranger3-5.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ranger3-5.png",
            bytes: 15874,
            sha: "c8ab94751670f8a07304f1ac2c9c44e7e8b14397",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ranger3-5.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ranger6-9.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ranger6-9.png",
            bytes: 12501,
            sha: "2665a1acc298c4913061b5eadc791fd8b343c46c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ranger6-9.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/rashid.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rashid.png",
            bytes: 16337,
            sha: "c120548d8ac2c9395cf7caad82829fc3105793fd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rashid.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/rlab-venus.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rlab-venus.png",
            bytes: 22293,
            sha: "b78ffdcbaac9f8abfc0a0d63cb5491bf852a9162",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rlab-venus.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/rosetta.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rosetta.png",
            bytes: 9923,
            sha: "76b8bb9d7af7b60dd71ebb34f463717950362282",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/rosetta.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/sakigake.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/sakigake.png",
            bytes: 20266,
            sha: "9b40409ba77926ddaa6a795d9042277eb7400c7e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/sakigake.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/sci.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/sci.png",
            bytes: 33564,
            sha: "a9ae3b5632072edeb9db841a7545f58bde3ad52d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/sci.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/shinen1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/shinen1.png",
            bytes: 14822,
            sha: "440a905cb8b8a9519f0979755da22d7d37da156e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/shinen1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/shinen2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/shinen2.png",
            bytes: 9547,
            sha: "cfb5d72c44bab3259e55d433c5d0cb0fb0f71903",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/shinen2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/shukrayaan.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/shukrayaan.png",
            bytes: 6536,
            sha: "286db7935e203e936c05917e136eee55f680face",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/shukrayaan.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/slim-lev1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/slim-lev1.png",
            bytes: 32217,
            sha: "28d684a717583149acbb378735212eee126dcedf",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/slim-lev1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/slim-lev2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/slim-lev2.png",
            bytes: 18381,
            sha: "a3446259ee766f8911e63a5b60554e92ec41c8e8",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/slim-lev2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/slim.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/slim.png",
            bytes: 32679,
            sha: "954da967c689cbb0932ca2720136afd4a07bb3ce",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/slim.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/smart1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/smart1.png",
            bytes: 6755,
            sha: "06017ee9c3d0c201458163d64db65543f51508ec",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/smart1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/soho.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/soho.png",
            bytes: 9209,
            sha: "2303dca1fa8600eca4c86fb3d6a389a17eee9339",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/soho.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/sojourner.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/sojourner.png",
            bytes: 23461,
            sha: "504ff7cd0eb20a837a17aa286dfb8f00e0f09a11",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/sojourner.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/solarorbiter.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/solarorbiter.png",
            bytes: 7066,
            sha: "9465ddc0b597a7adb36950b4f002eb0c31e27dd9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/solarorbiter.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/soraq.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/soraq.png",
            bytes: 25728,
            sha: "3a13613bbe65dbc8a0ecbb7087cc68b8ce885037",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/soraq.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/spaceil.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/spaceil.png",
            bytes: 20599,
            sha: "2c1acaf43d61a69612d7107dedfce825e71ac632",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/spaceil.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/spp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/spp.png",
            bytes: 10776,
            sha: "e17134bcf70b690e18a81b1b288587b37e44959b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/spp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/srg.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/srg.png",
            bytes: 12815,
            sha: "22b05e50c36538fbcf98ed13b293d0727c8e6f7f",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/srg.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/stardust-srp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/stardust-srp.png",
            bytes: 24665,
            sha: "c5c0109d476ae716394b764d97f39d3f9a8e3f14",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/stardust-srp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/stardust.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/stardust.png",
            bytes: 15419,
            sha: "eef6b6c5e9cf69898741e955932bf71d544ba99d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/stardust.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/stereo.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/stereo.png",
            bytes: 12491,
            sha: "a6e46bc437bc489e43a8ef749557ec893c34032e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/stereo.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/surveyor-sd.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/surveyor-sd.png",
            bytes: 4199,
            sha: "25061e7f583c63d9c6cbbb94063a77a185ac2567",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/surveyor-sd.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/surveyor.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/surveyor.png",
            bytes: 11743,
            sha: "3de376e90d5573c79ea9cb0ef00d7ca21c1f9a19",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/surveyor.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/susei.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/susei.png",
            bytes: 16562,
            sha: "b9f8e3633ecdf79c2f747e4b1025402220f0212a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/susei.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/swfo-l1.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/swfo-l1.png",
            bytes: 5658,
            sha: "e0b52f6bf28406a976cf89a9fdf33778c6b49092",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/swfo-l1.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/tesla.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tesla.png",
            bytes: 16367,
            sha: "ae1c2628d5635ae27e00f72490006c981193ef68",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tesla.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/tiandu.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tiandu.png",
            bytes: 12413,
            sha: "a536d859b059741422969f4058f16be17d5f6c81",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tiandu.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/tianwen-rv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen-rv.png",
            bytes: 12724,
            sha: "67e3150fbbd1e09b961ca396a8983ed65c4c71d5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen-rv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/tianwen2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen2.png",
            bytes: 20580,
            sha: "7a1d488ed5e860e8a2e6c182ec9e6b22f11bf278",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/tianwen3-ld.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen3-ld.png",
            bytes: 6613,
            sha: "4090d30b7f8dc9a5f99c5632faad5553d42c1937",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen3-ld.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/tianwen3-o.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen3-o.png",
            bytes: 8555,
            sha: "ea4f39b44e7506d59bd02545a4f8ba48fb15a332",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tianwen3-o.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/tmiles.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tmiles.png",
            bytes: 10836,
            sha: "29d246fc03ce9b3a3b9306fc704e6519e9f8709e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/tmiles.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/ulysses.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ulysses.png",
            bytes: 14046,
            sha: "3608b08457d04973e814e5800103a1c17e03988e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/ulysses.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/vega-b.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vega-b.png",
            bytes: 10112,
            sha: "91eb859bf0ed76189597600357312808facd33da",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vega-b.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/vega-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vega-l.png",
            bytes: 11099,
            sha: "98da31b9c68c20546331b54ec82b5ccbc89cb5c6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vega-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/vega.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vega.png",
            bytes: 20039,
            sha: "f19f45f9360280cc62709775776b22879a7e096d",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vega.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-1v.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-1v.png",
            bytes: 20369,
            sha: "243cddade8421980e3629744a131c2ce7f1d5fda",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-1v.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-1va.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-1va.png",
            bytes: 18257,
            sha: "598460deb0d7d0c9c08117ab45d0967cec27741e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-1va.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-1vp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-1vp.png",
            bytes: 16965,
            sha: "5a5f9ff124b1b935d025cb03eb4859d1ddd64b7e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-1vp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-2mv.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-2mv.png",
            bytes: 9756,
            sha: "777ea6afcd1f2ac97c1dbbe932bcb9ce795ed48c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-2mv.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-2v.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-2v.png",
            bytes: 15484,
            sha: "21ca72c9da5ad6f9209720fe7e1304ec0eaf4c36",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-2v.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-3mv3.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3mv3.png",
            bytes: 8591,
            sha: "8cd940761e9ec41f7e7710b96decd2762e9a2e08",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3mv3.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-3mv4.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3mv4.png",
            bytes: 17586,
            sha: "2c873a54554816c78e73934a1137e6a928c8adc9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3mv4.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-3v.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3v.png",
            bytes: 10145,
            sha: "ba36e84846c5cfd1e9901e70b6e16829b6ef3fbc",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3v.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-3vp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3vp.png",
            bytes: 21257,
            sha: "17a643e32204af3882a85fad6bafad3a3b7f0aab",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-3vp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-4v-2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v-2.png",
            bytes: 25827,
            sha: "491413331b93c5bd1b23c187971eace9588b65d9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v-2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-4v1mp.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v1mp.png",
            bytes: 26749,
            sha: "be346238204027cc3ebf6ce2ade6d67f0d74f691",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v1mp.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-4v1p.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v1p.png",
            bytes: 24152,
            sha: "1534f357c2c7e8de9be27175c99bd3e8ab3d71c8",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v1p.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-4v1s.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v1s.png",
            bytes: 23155,
            sha: "4908d231ef7eb96d06aac6ca278b9de9af2a4c2c",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-4v1s.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/venera-d.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-d.png",
            bytes: 20371,
            sha: "c8b1600deb0fd67eb2ee2ea8159ff5505dde6e66",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/venera-d.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/veritas.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/veritas.png",
            bytes: 14631,
            sha: "3ae57f514114a7131822cd2a5123a9a3e5404e57",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/veritas.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/vex.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vex.png",
            bytes: 16484,
            sha: "9ca11a7e0873732e91e2cacdf2de022c4f5517f2",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vex.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/vigil.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vigil.png",
            bytes: 6163,
            sha: "c971112544188677a727cd57238dec83ba5c6458",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/vigil.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/viking-l.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/viking-l.png",
            bytes: 21916,
            sha: "a7785e6d25c415c99d850e123842bbfcbd6abf50",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/viking-l.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/viking-o.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/viking-o.png",
            bytes: 12584,
            sha: "09713f37b6c272b4667d35957e65ed79e8a290bd",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/viking-o.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/viper.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/viper.png",
            bytes: 22013,
            sha: "071b12fe937b269606c8a35c06030071723f6814",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/viper.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/voyager-disk.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/voyager-disk.png",
            bytes: 5576,
            sha: "19c9765cc170c54bc41eb62ae591bf7a1680978a",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/voyager-disk.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/voyager1-2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/voyager1-2.png",
            bytes: 9198,
            sha: "fa7f064bb5f35690cd03a31cee2edcefb6aa9cfc",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/voyager1-2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/webb.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/webb.png",
            bytes: 12593,
            sha: "c31b07f9bf4863cc17036fdb39c50d7fb6b03188",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/webb.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/wind.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/wind.png",
            bytes: 14460,
            sha: "9582fed31e3114891f1c5aa5c993e8ae9f6eafda",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/wind.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/wmap.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/wmap.png",
            bytes: 21037,
            sha: "c7a1cff764235106c1cfbb0451b4981d946d1365",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/wmap.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/yinghuo.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/yinghuo.png",
            bytes: 6535,
            sha: "0eec372364d52b5c157d436889e297f5d2bc931b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/yinghuo.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/zond-3mv1a.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/zond-3mv1a.png",
            bytes: 11950,
            sha: "12c89dc109f45e3537ad4f4b1310623b6f18e262",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/zond-3mv1a.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/probes/zond-3mv4.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/zond-3mv4.png",
            bytes: 18102,
            sha: "22f953b0a7c8689fc9a3f780355657ef5baa34f9",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/zond-3mv4.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Upstream does not supply individual authorship for this spacecraft thumbnail.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/ceres.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/ceres.png",
            bytes: 14216,
            sha: "682ddc4160ccde9b485a7608641d712ca095cb49",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/ceres.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/comet.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/comet.png",
            bytes: 5971,
            sha: "90c768625a3e9714f6951e4956d6f15117594a1e",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/comet.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/earth.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/earth.png",
            bytes: 37753,
            sha: "7c33b3ddcdcdcde3c99631eb6e827fe6b04f4a46",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/earth.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/jupiter.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/jupiter.png",
            bytes: 37304,
            sha: "dfc59e76f8aa222d6c90256ad506172305093338",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/jupiter.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/mars.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/mars.png",
            bytes: 25004,
            sha: "4cfb35b23a23c8c0ac9ab7204d403ce265c85bb6",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/mars.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/mercury.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/mercury.png",
            bytes: 20442,
            sha: "c583ee8bdc4984092a0ba5f982639c7c0c594eb8",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/mercury.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/moon.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/moon.png",
            bytes: 27020,
            sha: "01513659b00865d95185a22195ea42dd5bfda752",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/moon.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/neptune.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/neptune.png",
            bytes: 16891,
            sha: "94b09ca8ff19292e542a74d6f6beb4ff140766e5",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/neptune.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/pluto.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/pluto.png",
            bytes: 31020,
            sha: "f4ee0fcc67f79ecf5ded80d6928cc79c619d8cfa",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/pluto.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/saturn.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/saturn.png",
            bytes: 43358,
            sha: "77dfa6cb920d4caf2c1e6ca0bb9a40ede3e2a5cc",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/saturn.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/sun.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/sun.png",
            bytes: 21980,
            sha: "071a63ac71275e2f2900f8be069b846af086872b",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/sun.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/uranus.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/uranus.png",
            bytes: 13882,
            sha: "9c83fa2f53e2b56270daf3abb1067b74e3029b84",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/uranus.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            path: "assets/planets/venus2.png",
            downloadUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/venus2.png",
            bytes: 23629,
            sha: "aaa60ba98be558136a0ea606fcdbf4f5533af866",
            sourceUrl: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/images/planets/venus2.png",
            credit: "From Olaf Frohn / Solar System Exploration History repository; original image credits are listed in upstream readme.md.",
            upstreamCredits: "https://github.com/ofrohn/seh/blob/3e532f745efb46f84fc50c23f63c5b155fca615d/readme.md#sources",
            creditScope: "Collective planetary-image credits are listed below; exact per-file attribution is not supplied by upstream.",
            individualImageLicense: "Not separately specified in upstream metadata"
        }, {
            localPath: "assets/probes/kepler.png",
            sourcePath: "images/probes/kepler.png",
            sourceUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/kepler.png",
            sourceGitBlobSha: "951a1b165e4d0b3f1468133d7da51786207237bb",
            sha256: "b7b673ffb001e4eebd97eae6e11c8749b260a8db86cce9945b79a83fb9766480",
            bytes: 22852,
            attribution: "Solar System Exploration History, Olaf Frohn; upstream image credits apply"
        }, {
            localPath: "assets/probes/spitzer.png",
            sourcePath: "images/probes/spitzer.png",
            sourceUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/spitzer.png",
            sourceGitBlobSha: "5b2b677c0dd2144ea3874fe5c485995a4be82a53",
            sha256: "c9493cc60976db70e5d590f623979a300e88d6cf0145d8284d54fb50cfbd4268",
            bytes: 11816,
            attribution: "Solar System Exploration History, Olaf Frohn; upstream image credits apply"
        }, {
            localPath: "assets/probes/lisapf.png",
            sourcePath: "images/probes/lisapf.png",
            sourceUrl: "https://raw.githubusercontent.com/ofrohn/seh/3e532f745efb46f84fc50c23f63c5b155fca615d/images/probes/lisapf.png",
            sourceGitBlobSha: "d2cbc04e39b39bac2beb19dc3660f5664f6a5b6c",
            sha256: "8f2d87970df8667ca191f0b6da07b94ca0e791e27100bad2c7996050ee0bc569",
            bytes: 28009,
            attribution: "Solar System Exploration History, Olaf Frohn; upstream image credits apply"
        }, {
            path: "assets/planets/jupiter-cassini.jpg",
            downloadUrl: "https://svs.gsfc.nasa.gov/vis/a030000/a030300/a030319/jupiter-cassini.jpg",
            sourceUrl: "https://svs.gsfc.nasa.gov/30319",
            bytes: 323671,
            sha256: "07752758f332d86462de214b96475bc04a4fd9704d2371c21497bc49712f8ae2",
            credit: "NASA/JPL/University of Arizona",
            description: "True-color simulated globe from four Cassini images (PIA02873). Entire published JPEG retained; SVG crops the black margins.",
            licenseNote: "NASA media usage guidelines; credit supplied by NASA SVS.",
            retrievedDate: "2026-10-21"
        } ],
        upstreamImageCredits: [ {
            name: "The Planetary Society",
            url: "http://www.planetary.org/explore/space-topics/space-imaging/",
            scope: "Planet images, collectively credited by upstream"
        }, {
            name: "Planetary Maps — Steve Albers",
            url: "http://laps.noaa.gov/albers/sos/sos.html",
            scope: "Planetary maps, collectively credited by upstream"
        }, {
            name: "NASA Visible Earth",
            url: "http://visibleearth.nasa.gov/view.php?id=57752",
            scope: "Earth imagery credit in upstream"
        }, {
            name: "USGS Moon shaded relief",
            url: "http://webgis.wr.usgs.gov/pigwad/down/moon_airbrushed_shadedrelief_warp.htm",
            scope: "Moon map credit in upstream"
        }, {
            name: "NASA Mars MOLA",
            url: "http://mola.gsfc.nasa.gov/images.html",
            scope: "Mars map credit in upstream"
        }, {
            name: "Dr. Paul Schenk — Lunar and Planetary Institute",
            url: "http://www.lpi.usra.edu/science/schenk/",
            scope: "Neptune rings credit in upstream"
        }, {
            name: "Historic Spacecraft — Richard Kruse",
            url: "http://historicspacecraft.com/",
            scope: "Rocket images in upstream; rocket images are not included in this asset bundle"
        } ],
        creditsNote: "Images are reproduced from the pinned upstream repository. The original repository LICENSE is retained without alteration. Collective image-credit URLs are reproduced from its readme; these do not establish a per-file author or license. No blanket public-domain, NASA-authorship or new license claim is made for the asset bundle.",
        branding: {
            path: "assets/scitopus-logo.webp",
            sourceUrl: "https://scitopus.com/images/headerlogo.webp",
            credit: "SciTopus",
            description: "Existing main-site logo reused with owner authorization",
            sha256: "d982123a1e8597f06b86a69fc5255bf9a30b768aabb56a543c981df596e83c12"
        },
        rotationDemo: {
            usedBy: "planet-options.html only; main atlas images unchanged",
            sourceUrl: "https://www.solarsystemscope.com/textures/",
            credit: "Solar System Scope",
            license: "CC BY 4.0",
            licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
            modifications: "Resized equirectangular maps to 512x256 and 1024x512; converted to WebP quality85. Demo uses a schematic common rotation period.",
            files: [ {
                path: "assets/rotation/mercury-512.webp",
                bytes: 26162,
                sha256: "3e9782d9b1892ed32764f5aeb0ec8c705944051a0025df578c47262ded3504e2"
            }, {
                path: "assets/rotation/mercury-1024.webp",
                bytes: 107064,
                sha256: "5d3c4b5cf7347634dd125d420c7dbb5a8fa440f8da74507ffa772b4129c68a2a"
            }, {
                path: "assets/rotation/venus-512.webp",
                bytes: 5794,
                sha256: "36a66bf8affdccf4f26e0c2007b65e3451a325bb06b86fd1998177db9473109b"
            }, {
                path: "assets/rotation/venus-1024.webp",
                bytes: 15010,
                sha256: "6c30b28156ff237c341d3fd52292ca7750ba0950fff6f4b9c17178159a1b5f26"
            }, {
                path: "assets/rotation/earth-512.webp",
                bytes: 16834,
                sha256: "a5f841f3236ef83ae6395ebcfab25d2ffd461ac69683de7b6f3cc2638b6e7f4a"
            }, {
                path: "assets/rotation/earth-1024.webp",
                bytes: 49646,
                sha256: "d93600868fc4814e109c30ccb22590243d0f5a10662ae641ccfa33c1134ad190"
            }, {
                path: "assets/rotation/mars-512.webp",
                bytes: 21230,
                sha256: "5f2e86847f4e106b7b5287f30c5451362037c3dc12f3f4e779b1f6ae0626c41e"
            }, {
                path: "assets/rotation/mars-1024.webp",
                bytes: 70654,
                sha256: "d854f60ba3d59f66d0597abe7e560c7ffcdf43a05205666072719c2d2a9d1c84"
            }, {
                path: "assets/rotation/jupiter-512.webp",
                bytes: 15034,
                sha256: "4d47c63ba550fb9066a1f41b63e1dbb096a847f296bcdb84cddf7576bcf3ba1d"
            }, {
                path: "assets/rotation/jupiter-1024.webp",
                bytes: 48238,
                sha256: "8d813b426c06b1a8e6ff75dd6685e13278e94abd7a500d4b997d784474fa92ce"
            }, {
                path: "assets/rotation/saturn-512.webp",
                bytes: 3646,
                sha256: "f75244aeae0c635dcba6a717a310e83089b368a6a9518a975a681232f8dd2742"
            }, {
                path: "assets/rotation/saturn-1024.webp",
                bytes: 11558,
                sha256: "6fbee7ea4fc0eec64af152fb543e345945742e900be5e3794a6b282f68985ab9"
            }, {
                path: "assets/rotation/uranus-512.webp",
                bytes: 816,
                sha256: "a45eebdf1471eb86afd665e6b32aa597315ea5dd10c735c2d47f37e29e6dbbfd"
            }, {
                path: "assets/rotation/uranus-1024.webp",
                bytes: 2748,
                sha256: "12ab595fc4c4a2f68dee6bf6499dc87d11dc078af9836b558f4cca4e67c84dcd"
            }, {
                path: "assets/rotation/neptune-512.webp",
                bytes: 2262,
                sha256: "58bd79b949da4f840551abd9880a440c49401050bfdfb43f6b938d3ad634b35b"
            }, {
                path: "assets/rotation/neptune-1024.webp",
                bytes: 6072,
                sha256: "651c6cedf66d033390dde36e612e0597daec3ddcef522f1581f8b8d31669c46d"
            } ]
        }
    },
    license: 'Copyright (c) 2015, Olaf Frohn\nAll rights reserved.\n\nRedistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:\n\n1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.\n\n2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.\n\n3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.\n\nTHIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.\n'
};