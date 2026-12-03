(() => {
    "use strict";
    const bodies = [ {
        id: "sun",
        name: "Солнце",
        x: -850,
        y: 366,
        r: 980,
        color: "#d2a766"
    }, {
        id: "mercury",
        name: "Меркурий",
        x: 320,
        y: 366,
        r: 18,
        color: "#aaa18f"
    }, {
        id: "venus",
        name: "Венера",
        x: 420,
        y: 366,
        r: 30,
        color: "#d5b77c"
    }, {
        id: "earth",
        name: "Земля",
        x: 595,
        y: 366,
        r: 39,
        color: "#78a7b2"
    }, {
        id: "moon",
        name: "Луна",
        x: 595,
        y: 282,
        r: 9,
        color: "#d6d8d2"
    }, {
        id: "mars",
        name: "Марс",
        x: 778,
        y: 366,
        r: 25,
        color: "#bd7254"
    }, {
        id: "jupiter",
        name: "Юпитер",
        x: 1093,
        y: 366,
        r: 106,
        color: "#c9ad8c"
    }, {
        id: "saturn",
        name: "Сатурн",
        x: 1399,
        y: 366,
        r: 88,
        color: "#cbbba0"
    }, {
        id: "uranus",
        name: "Уран",
        x: 1620,
        y: 366,
        r: 41,
        color: "#a6cbca"
    }, {
        id: "neptune",
        name: "Нептун",
        x: 1747,
        y: 366,
        r: 40,
        color: "#5b75ae"
    }, {
        id: "pluto",
        name: "Плутон",
        x: 1863,
        y: 366,
        r: 11,
        color: "#c3a486"
    }, {
        id: "asteroid",
        name: "Другие малые тела",
        x: 959,
        y: 735,
        r: 3,
        color: "#c4b779"
    }, {
        id: "comet",
        name: "Другие кометы",
        x: 875,
        y: 735,
        r: 3,
        color: "#89b2c3"
    }, {
        id: "interstellar",
        name: "Дальний космос",
        x: 1965,
        y: 108,
        r: 2,
        color: "#d7d8d2"
    }, {
        id: "l1",
        name: "Солнце — Земля L₁",
        x: 529,
        y: 366,
        r: 3,
        color: "#d4c68c"
    }, {
        id: "l2",
        name: "Солнце — Земля L₂",
        x: 661,
        y: 366,
        r: 3,
        color: "#d4c68c"
    } ];
    const small = [ [ "itokawa", "25143 ITOKAWA", 478, 366, 3, "asteroid", "itokawa", 466, 295 ], [ "halley", "1P / HALLEY", 496, 366, 3, "comet", "halley", 479, 430 ], [ "grigg", "26P / GRIGG–SKJELLERUP", 515, 366, 3, "comet", "grigg", 482, 473 ], [ "giacobini", "21P / GIACOBINI–ZINNER", 546, 513, 3, "comet", "giacobini", 493, 505 ], [ "bennu", "101955 BENNU", 679, 366, 3, "asteroid", "bennu", 664, 449 ], [ "hartley", "103P / HARTLEY 2", 697, 366, 3, "comet", "hartley", 682, 466 ], [ "tempel", "9P / TEMPEL 1", 714, 366, 3, "comet", "tempel", 700, 482 ], [ "toutatis", "4179 TOUTATIS", 731, 366, 3, "asteroid", "toutatis", 719, 529 ], [ "dimorphos", "DIMORPHOS", 748, 366, 3, "asteroid", "dimorphos", 734, 549 ], [ "ryugu", "162173 RYUGU", 751, 477, 4, "asteroid", "ryugu", 734, 570 ], [ "braille", "9969 BRAILLE", 729, 366, 3, "asteroid", "braille", 716, 508 ], [ "eros", "433 EROS", 820, 366, 3, "asteroid", "eros", 825, 391 ], [ "ceres", "1 CERES", 853, 329, 10, "asteroid", "ceres", 842, 319 ], [ "vesta", "4 VESTA", 853, 410, 5, "asteroid", "vesta", 840, 419 ], [ "gaspra", "951 GASPRA", 853, 256, 3, "asteroid", "gaspra", 841, 250 ], [ "ida", "243 IDA", 853, 186, 3, "asteroid", "ida", 841, 179 ], [ "annefrank", "5535 ANNEFRANK", 853, 120, 3, "asteroid", "annefrank", 841, 113 ], [ "masursky", "2685 MASURSKY", 853, 55, 3, "asteroid", "masursky", 841, 48 ], [ "mathilde", "253 MATHILDE", 853, 470, 4, "asteroid", "mathilde", 841, 484 ], [ "apl", "132524 APL", 853, 537, 3, "asteroid", "apl", 841, 552 ], [ "steins", "2867 ŠTEINS", 853, 594, 3, "asteroid", "steins", 841, 608 ], [ "lutetia", "21 LUTETIA", 853, 651, 4, "asteroid", "lutetia", 841, 665 ], [ "borrelly", "19P / BORRELLY", 889, 366, 3, "comet", "borrelly", 881, 435 ], [ "wild", "81P / WILD 2", 915, 366, 3, "comet", "wild 2", 902, 505 ], [ "67p", "67P / ЧУРЮМОВА — ГЕРАСИМЕНКО", 940, 366, 3, "comet", "67p|churyumov", 954, 283 ], [ "honda", "45P / HONDA–MRKOS–PAJDUŠÁKOVÁ", 950, 689, 3, "comet", "45p|honda", 937, 706 ], [ "apophis", "99942 APOPHIS", 690, 555, 3, "asteroid", "apophis", 679, 595 ], [ "torifune", "98943 TORIFUNE", 713, 612, 3, "asteroid", "torifune", 702, 628 ], [ "ky26", "1998 KY26", 740, 671, 3, "asteroid", "1998 ky26", 730, 687 ], [ "dinkinesh", "152830 DINKINESH", 987, 139, 3, "asteroid", "dinkinesh", 976, 130 ], [ "donaldjohanson", "52246 DONALDJOHANSON", 988, 188, 3, "asteroid", "donaldjohanson", 976, 180 ], [ "eurybates", "3548 EURYBATES", 990, 77, 3, "asteroid", "eurybates", 978, 68 ], [ "polymele", "15094 POLYMELE", 1032, 77, 3, "asteroid", "polymele", 1020, 54 ], [ "leucus", "11351 LEUCUS", 1073, 77, 3, "asteroid", "leucus", 1063, 68 ], [ "orus", "21900 ORUS", 1116, 77, 3, "asteroid", "orus", 1106, 54 ], [ "patroclus", "617 PATROCLUS / MENOETIUS", 1162, 78, 3, "asteroid", "patroclus|menoetius", 1150, 68 ], [ "psyche", "16 PSYCHE", 965, 641, 4, "asteroid", "psyche", 954, 656 ], [ "arrokoth", "486958 ARROKOTH", 1928, 293, 3, "asteroid", "2014 mu69|arrokoth", 1917, 282 ], [ "earth-trailing", "ГЕЛИОЦЕНТРИЧЕСКИЕ ОБСЕРВАТОРИИ", 482, 190, 2, "sun", "earth following|earth trailing", 467, 178 ] ].map(([id, name, x, y, r, parent, match, labelX, labelY]) => ({
        id: id,
        name: name,
        x: x,
        y: y,
        r: r,
        parent: parent,
        match: match,
        labelX: labelX,
        labelY: labelY,
        kind: parent === "sun" ? "waypoint" : parent === "comet" ? "comet" : "asteroid",
        labelAnchor: "end"
    }));
    const moons = [ [ "phobos", "ФОБОС", 778, 321, 5, "mars" ], [ "deimos", "ДЕЙМОС", 799, 310, 3, "mars" ], [ "ganymede", "ГАНИМЕД", 1093, 124, 5, "jupiter" ], [ "callisto", "КАЛЛИСТО", 1093, 168, 4, "jupiter" ], [ "io", "ИО", 1093, 211, 4, "jupiter" ], [ "amalthea", "АМАЛЬТЕЯ", 1093, 518, 3, "jupiter" ], [ "europa", "ЕВРОПА", 1093, 565, 4, "jupiter" ], [ "aegaeon", "ЭГЕОН", 1399, 43, 3, "saturn" ], [ "prometheus", "ПРОМЕТЕЙ", 1399, 70, 3, "saturn" ], [ "epimetheus", "ЭПИМЕТЕЙ", 1399, 96, 4, "saturn" ], [ "telesto", "ТЕЛЕСТО", 1399, 122, 3, "saturn" ], [ "helene", "ЕЛЕНА", 1399, 148, 3, "saturn" ], [ "calypso", "КАЛИПСО", 1399, 174, 3, "saturn" ], [ "janus", "ЯНУС", 1399, 201, 4, "saturn" ], [ "pallene", "ПАЛЛЕНА", 1399, 227, 3, "saturn" ], [ "iapetus", "ЯПЕТ", 1399, 254, 4, "saturn" ], [ "methone", "МЕФОНА", 1399, 487, 3, "saturn" ], [ "rhea", "РЕЯ", 1399, 514, 4, "saturn" ], [ "dione", "ДИОНА", 1399, 540, 4, "saturn" ], [ "hyperion", "ГИПЕРИОН", 1399, 566, 3, "saturn" ], [ "tethys", "ТЕФИЯ", 1399, 593, 3, "saturn" ], [ "polydeuces", "ПОЛИДЕВК", 1399, 619, 3, "saturn" ], [ "mimas", "МИМАС", 1399, 645, 4, "saturn" ], [ "enceladus", "ЭНЦЕЛАД", 1399, 672, 4, "saturn" ], [ "titan", "ТИТАН", 1399, 699, 6, "saturn" ], [ "phoebe", "ФЕБА", 1399, 725, 4, "saturn" ], [ "triton", "ТРИТОН", 1747, 472, 4, "neptune" ], [ "charon", "ХАРОН", 1863, 318, 4, "pluto" ] ].map(([id, name, x, y, r, parent], i) => ({
        id: id,
        name: name,
        x: x,
        y: y,
        r: r,
        parent: parent,
        kind: "moon",
        match: id,
        labelX: x + (parent === "saturn" && i % 3 === 0 ? 13 : -13),
        labelY: y + 3,
        labelAnchor: parent === "saturn" && i % 3 === 0 ? "start" : "end"
    }));
    const markers = [ ...small, ...moons ];
    const C = {
        venus: "#e1ae35",
        moon: "#c6c9c8",
        mars: "#d25537",
        solar: "#d67d50",
        halo: "#c7c39c",
        flyby: "#d2d2ca",
        cassini: "#c6bb4b",
        galileo: "#b18a50",
        comet: "#83adba",
        asteroid: "#c4af5f",
        purple: "#a987b4",
        warm: "#c2b8aa"
    };
    const styles = {
        pioneer10: [ 10, "galileo" ],
        pioneer11: [ 26, "flyby" ],
        voyager1: [ 27, "flyby" ],
        voyager2: [ 28, "flyby" ],
        galileo: [ 33, "galileo" ],
        cassini: [ 32, "cassini" ],
        juno: [ 36, "galileo" ],
        newhorizons: [ 38, "warm" ],
        messenger: [ 17, "flyby" ],
        mariner10: [ 30, "flyby" ],
        bepicolombo: [ 17, "flyby" ],
        dawn: [ 18, "flyby" ],
        near: [ 19, "asteroid" ],
        stardust: [ 20, "flyby" ],
        rosetta: [ 21, "comet" ],
        ds1: [ 31, "flyby" ],
        deepimpact: [ 34, "comet" ],
        hayabusa: [ 15, "asteroid" ],
        hayabusa2: [ 37, "purple" ],
        osirisrex: [ 42, "purple" ],
        dart: [ 40, "cassini" ],
        akatsuki: [ 39, "venus" ],
        vega1: [ 29, "venus" ],
        vega2: [ 29, "venus" ],
        giotto: [ 24, "comet" ],
        sakigake: [ 25, "comet" ],
        susei: [ 14, "comet" ],
        isee3: [ 23, "solar" ],
        ulysses: [ 16, "solar" ],
        spp: [ 41, "solar" ],
        solarorbiter: [ 9, "solar" ],
        spitzer: [ 35, "halo" ],
        kepler: [ 35, "halo" ],
        genesis: [ 13, "solar" ],
        phobos2: [ 22, "flyby" ]
    };
    const words = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[–—]/g, "-");
    function style(m) {
        const found = styles[m.id];
        if (found) return {
            group: found[0],
            color: C[found[1]],
            family: found[1]
        };
        const ds = m.destinations || [];
        let family = "flyby", group = null;
        if (m.orbitPoint || [ "soho", "wind", "ace", "dscovr", "imap", "swfol1", "carruthers", "lisapathfinder", "aditya" ].includes(m.id)) {
            family = "halo";
            group = m.orbitPoint === "L2" ? 12 : 11;
        } else if (ds.includes("moon") && !ds.some(d => [ "mars", "jupiter", "asteroid" ].includes(d))) {
            family = "moon";
            group = m.types?.includes("sample-return") || m.types?.includes("crewed") ? 4 : 3;
        } else if (ds.includes("mars") && !ds.some(d => [ "jupiter", "asteroid" ].includes(d))) {
            family = m.types?.includes("flyby") && !m.types?.some(t => [ "orbiter", "lander", "rover" ].includes(t)) ? "flyby" : "mars";
            group = family === "mars" ? 7 : 8;
        } else if (ds.includes("venus")) {
            family = "venus";
            group = 1;
        } else if (ds.includes("sun")) {
            family = "solar";
            group = 9;
        } else if (ds.includes("comet")) family = "comet"; else if (ds.includes("asteroid")) family = "asteroid";
        return {
            group: group,
            color: C[family],
            family: family
        };
    }
    function create(missions, providedBodies = bodies) {
        const map = new Map([ ...providedBodies, ...markers ].map(b => [ b.id, b ]));
        const rank = new Map;
        const groups = new Map;
        for (const m of missions) {
            const key = style(m).group || style(m).family;
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(m);
        }
        for (const rows of groups.values()) rows.sort((a, b) => String(a.launchDate).localeCompare(String(b.launchDate)) || a.id.localeCompare(b.id)).forEach((m, i) => rank.set(m.id, {
            index: i,
            fraction: rows.length > 1 ? i / (rows.length - 1) : .5
        }));
        const meaningful = new Set([ "fb", "ga", "oi", "lo", "soi", "sco", "so", "edl", "td", "tdn", "imp", "im", "sl", "arr", "app", "rd", "re", "sr" ]);
        const future = d => /^\d{4}/.test(d || "") && String(d).split("..")[0] > "2026-10-21";
        function visits(m) {
            if ([ "kepler", "spitzer" ].includes(m.id)) return [ {
                body: "earth-trailing",
                types: [ "sco" ],
                date: m.launchDate,
                future: false
            } ];
            if (m.orbitPoint) return [ {
                body: String(m.orbitPoint).toLowerCase(),
                types: [ "oi" ],
                date: m.events?.find(e => e.type === "oi")?.date || m.launchDate,
                future: m.outcome === "planned"
            } ];
            const result = [];
            let lastSmall = {};
            for (const raw of m.route || []) {
                const route = typeof raw === "string" ? {
                    body: raw,
                    type: "fb"
                } : raw;
                const found = (m.events || []).filter(e => e.date === route.date && e.body === route.body && e.type === route.type);
                const event = found.find(e => e.targetName === route.targetName) || found.find(e => e.detail) || found[0] || route;
                const partName = m.parts?.[Number(event.part)]?.name || "";
                if (/Huygens|Descent Module|LICIACube/i.test(partName)) continue;
                let id = route.body, info = words([ event.detail, event.rawLocation, route.targetName, event.targetName ].filter(Boolean).join(" "));
                const lagrange = info.match(/(?:esl|sun.earth l)([12])/);
                if (lagrange) id = "l" + lagrange[1]; else if ([ "asteroid", "comet" ].includes(id)) {
                    const obj = small.find(b => b.parent === id && b.match.split("|").some(v => info.includes(words(v))));
                    if (obj) {
                        lastSmall[id] = obj.id;
                        id = obj.id;
                    } else id = lastSmall[id] || id;
                } else {
                    const targets = [ route.targetName, event.targetName ].map(s => words(s).replace(/[^a-z0-9]/g, ""));
                    const child = moons.find(b => b.parent === id && targets.includes(b.id));
                    if (child) id = child.id;
                }
                if (id === "sun" && [ "ft", "tr", "toi", "tc" ].includes(route.type)) continue;
                if (route.body === "asteroid" && /kuiper belt/.test(info)) continue;
                if (!meaningful.has(route.type) && id !== "interstellar") continue;
                if (!map.has(id)) continue;
                const prev = result.at(-1), phaseFuture = m.outcome === "planned" || future(route.date);
                const repeatedFlyby = [ "fb", "ga" ].includes(route.type) && prev?.types.some(t => [ "fb", "ga" ].includes(t)) && route.date !== prev.date;
                if (prev?.body === id && prev.future === phaseFuture && !repeatedFlyby) {
                    prev.types.push(route.type);
                    prev.dates.push(route.date);
                    continue;
                }
                result.push({
                    body: id,
                    types: [ route.type ],
                    date: route.date,
                    dates: [ route.date ],
                    future: phaseFuture
                });
            }
            if (!result.length) {
                const halo = (m.events || []).find(e => /esl[12]/i.test(e.rawLocation || ""));
                const l = halo?.rawLocation.match(/esl([12])/i)?.[1];
                const id = l ? "l" + l : (m.destinations || []).find(d => map.has(d)) || "earth";
                result.push({
                    body: id,
                    types: m.types?.includes("orbiter") ? [ "oi" ] : [ "fb" ],
                    date: m.launchDate,
                    future: m.outcome === "planned"
                });
            }
            if (m.types?.includes("crewed") && result.at(-1)?.body !== "earth" && (m.events || []).some(e => e.body === "earth" && [ "rd", "edl", "re" ].includes(e.type))) result.push({
                body: "earth",
                types: [ "edl" ],
                future: false
            });
            if (m.types?.includes("escape") && !result.some(v => v.body === "interstellar")) result.push({
                body: "interstellar",
                types: [ "escape" ],
                future: false
            });
            return result;
        }
        const radians = a => a * Math.PI / 180;
        const num = n => Math.round(n * 100) / 100;
        const xy = p => `${num(p.x)} ${num(p.y)}`;
        function routeFor(m) {
            const v = visits(m), q = rank.get(m.id)?.fraction ?? .5, index = rank.get(m.id)?.index || 0, spacing = 4 + q * 13;
            const earth = map.get("earth"), outer = v.some(e => [ "jupiter", "saturn", "uranus", "neptune", "pluto", "interstellar" ].includes(e.body));
            const segments = [], points = [], orbits = [], solarOrbits = [], legs = [], visitCount = new Map;
            let current = null, currentBody = "earth", phaseDate = m.launchDate;
            const surfaceContacts = new Map, usedSurfaceLaunches = new Set, contactTypes = new Set([ "td", "tdn", "edl", "imp", "im", "sl", "sr", "rd", "re" ]);
            function unit(x, y) {
                const length = Math.hypot(x, y) || 1;
                return {
                    x: x / length,
                    y: y / length
                };
            }
            function node(b, rx, ry, a, dir) {
                const t = radians(a), tangent = unit(-rx * Math.sin(t) * dir, ry * Math.cos(t) * dir);
                return {
                    x: b.x + rx * Math.cos(t),
                    y: b.y + ry * Math.sin(t),
                    tx: tangent.x,
                    ty: tangent.y
                };
            }
            function add(d, kind, isFuture = false, extra = {}) {
                segments.push({
                    d: d,
                    kind: kind,
                    future: isFuture,
                    eventDate: phaseDate,
                    ...extra
                });
            }
            function arc(b, rx, ry, start, sweep, kind, isFuture = false) {
                const dir = Math.sign(sweep), begin = node(b, rx, ry, start, dir);
                let d = "M " + xy(begin), a = start, left = sweep;
                while (Math.abs(left) > .01) {
                    const step = Math.sign(left) * Math.min(179.9, Math.abs(left));
                    a += step;
                    const p = node(b, rx, ry, a, dir);
                    d += ` A ${num(rx)} ${num(ry)} 0 0 ${step > 0 ? 1 : 0} ${xy(p)}`;
                    left -= step;
                }
                if (Math.abs(sweep) >= 359.99) d += " Z";
                add(d, kind, isFuture, {
                    body: b.id,
                    ellipse: {
                        cx: b.x,
                        cy: b.y,
                        rx: rx,
                        ry: ry,
                        start: start,
                        sweep: sweep
                    }
                });
                current = node(b, rx, ry, start + sweep, dir);
                currentBody = b.id;
                if (kind === "capture" || kind === "halo") orbits.push({
                    body: b.id,
                    cx: b.x,
                    cy: b.y,
                    rx: rx,
                    ry: ry,
                    future: isFuture
                });
            }
            function surfaceCurve(b, orbital, angle = 180, descending = false) {
                const start = radians(angle), radius = Math.hypot(orbital.x - b.x, orbital.y - b.y), end = Math.atan2(orbital.y - b.y, orbital.x - b.x), delta = Math.atan2(Math.sin(end - start), Math.cos(end - start)), gap = radius - b.r;
                const tx = (descending ? -1 : 1) * orbital.tx, ty = (descending ? -1 : 1) * orbital.ty, radialDot = tx * Math.cos(end) + ty * Math.sin(end), radial = Math.abs(radialDot) > .9, turn = Math.sign(-tx * Math.sin(end) + ty * Math.cos(end)) || 1, omega = radial ? 0 : turn * Math.max(Math.abs(delta) * .7, Math.PI / 6);
                const at = t => {
                    const a = start + delta * (3 * t * t - 2 * t * t * t) + omega * (t * t * t - t * t), da = delta * (6 * t - 6 * t * t) + omega * (3 * t * t - 2 * t), f = radial ? radialDot > 0 ? t : t + 2 * t * t - 2 * t * t * t : 2 * t - t * t, df = radial ? radialDot > 0 ? 1 : 1 + 4 * t - 6 * t * t : 2 - 2 * t, r = b.r + gap * f, dr = gap * df, c = Math.cos(a), s = Math.sin(a);
                    return {
                        x: b.x + r * c,
                        y: b.y + r * s,
                        dx: dr * c - r * s * da,
                        dy: dr * s + r * c * da
                    };
                };
                const n = Math.max(3, Math.ceil((Math.abs(delta) + Math.abs(omega) / 3) / (Math.PI / 8))), curves = [];
                for (let i = 0; i < n; i++) {
                    const a = at(i / n), z = at((i + 1) / n), h = 1 / (3 * n);
                    curves.push([ a, {
                        x: a.x + a.dx * h,
                        y: a.y + a.dy * h
                    }, {
                        x: z.x - z.dx * h,
                        y: z.y - z.dy * h
                    }, z ]);
                }
                if (descending) curves.reverse().forEach(c => c.reverse());
                const a = curves[0][0], z = curves.at(-1)[3], contact = at(0);
                return {
                    d: "M " + xy(a) + " " + curves.map(c => "C " + xy(c[1]) + " " + xy(c[2]) + " " + xy(c[3])).join(" "),
                    contact: {
                        x: contact.x,
                        y: contact.y
                    },
                    end: {
                        x: z.x,
                        y: z.y
                    }
                };
            }
            function contactFor(visit, b) {
                const dates = new Set(visit.dates || [ visit.date ]), events = (m.events || []).filter(e => dates.has(e.date) && contactTypes.has(e.type) && (e.body === b.id || e.body === b.parent) && !/fail:|show:0|(?:^|;)s4b(?:;|$)|marker probe/i.test(e.rawDetail || ""));
                const touch = events.filter(e => [ "td", "tdn", "sl", "sr", "rd", "re" ].includes(e.type));
                return (touch.length ? touch : events).sort((a, z) => String(a.date).localeCompare(String(z.date)))[0];
            }
            function surfaceLaunch(b, contact, next) {
                return (m.events || []).find(e => e.type === "l" && e.body === b.id && b.id !== "earth" && Date.parse(e.date) >= Date.parse(contact?.date) && (!next?.date || Date.parse(e.date) <= Date.parse(next.date)));
            }
            function landAt(visit, b, entry, contact, isFuture, throughFlyby, captured, next) {
                if (!contact) return null;
                const launch = surfaceLaunch(b, contact, next), returning = Boolean(launch && next), primary = !throughFlyby && (!captured || m.types?.includes("crewed") || m.types?.includes("sample-return"));
                const angle = b.id === "earth" ? 0 : Math.atan2(entry.y - b.y, entry.x - b.x) * 180 / Math.PI, curve = surfaceCurve(b, entry, angle, true), kind = primary ? "surface-arrival" : "component-arrival";
                add(curve.d, kind, isFuture, {
                    body: b.id,
                    eventDate: contact.date,
                    guide: !primary,
                    primary: primary && returning,
                    contact: "surface",
                    component: contact.part || ""
                });
                points.push({
                    ...curve.contact,
                    body: b.id,
                    label: b.name,
                    date: contact.date,
                    future: isFuture
                });
                surfaceContacts.set(b.id, {
                    point: curve.contact,
                    angle: angle,
                    contact: contact
                });
                return {
                    returning: primary && returning,
                    launch: launch,
                    angle: angle,
                    point: curve.contact
                };
            }
            function connect(target, to, isFuture) {
                const dx = to.x - current.x, dy = to.y - current.y, dist = Math.hypot(dx, dy), handle = Math.min(205, Math.max(16, dist * .38));
                let c1 = {
                    x: current.x + current.tx * handle,
                    y: current.y + current.ty * handle
                }, c2 = {
                    x: to.x - to.tx * handle,
                    y: to.y - to.ty * handle
                };
                const obstacles = providedBodies.filter(b => b.r > 12 && b.id !== "sun" && b.id !== currentBody && b.id !== target.id);
                const hits = obstacles.filter(b => {
                    for (let s = 1; s < 40; s++) {
                        const t = s / 40, u = 1 - t, x = u * u * u * current.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * to.x, y = u * u * u * current.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * to.y;
                        if (Math.hypot(x - b.x, y - b.y) < b.r + 5) return true;
                    }
                    return false;
                });
                let curves = [ [ current, c1, c2, to ] ], d = `M ${xy(current)} C ${xy(c1)} ${xy(c2)} ${xy(to)}`;
                if (hits.length) {
                    const goBelow = outer || current.y > 366 || to.y > 366;
                    const middle = {
                        x: (current.x + to.x) / 2,
                        y: goBelow ? Math.max(...hits.map(b => b.y + b.r)) + 32 : Math.min(...hits.map(b => b.y - b.r)) - 32
                    };
                    const h = Math.min(110, Math.abs(dx) * .28 + 20), sign = Math.sign(dx) || 1;
                    curves = [ [ current, {
                        x: current.x + current.tx * h,
                        y: current.y + current.ty * h
                    }, {
                        x: middle.x - sign * h,
                        y: middle.y
                    }, middle ], [ middle, {
                        x: middle.x + sign * h,
                        y: middle.y
                    }, {
                        x: to.x - to.tx * h,
                        y: to.y - to.ty * h
                    }, to ] ];
                    d = curves.map((c, i) => (i ? "" : "M " + xy(c[0]) + " ") + `C ${xy(c[1])} ${xy(c[2])} ${xy(c[3])}`).join(" ");
                }
                const disks = providedBodies.filter(b => b.r > 12 && b.id !== "sun");
                const blocked = disks.filter(b => curves.some(([a, c, e, z]) => {
                    for (let i = 0; i <= 80; i++) {
                        const t = i / 80, u = 1 - t, x = u * u * u * a.x + 3 * u * u * t * c.x + 3 * u * t * t * e.x + t * t * t * z.x, y = u * u * u * a.y + 3 * u * u * t * c.y + 3 * u * t * t * e.y + t * t * t * z.y;
                        if (Math.hypot(x - b.x, y - b.y) < b.r + .6) return true;
                    }
                    return false;
                }));
                if (blocked.length) d = clearTransfer(current, to, disks, blocked) || d;
                add(d, "transfer", isFuture, {
                    from: currentBody,
                    to: target.id
                });
                legs.push({
                    from: currentBody,
                    to: target.id
                });
                current = to;
                currentBody = target.id;
            }
            function clearTransfer(from, to, disks, blocked) {
                const clear = (a, z) => disks.every(b => {
                    const dx = z.x - a.x, dy = z.y - a.y, t = Math.max(0, Math.min(1, ((b.x - a.x) * dx + (b.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
                    return Math.hypot(a.x + t * dx - b.x, a.y + t * dy - b.y) >= b.r + 1;
                });
                const minX = Math.min(from.x, to.x) - 130, maxX = Math.max(from.x, to.x) + 130, minY = Math.min(from.y, to.y) - 130, maxY = Math.max(from.y, to.y) + 130;
                const nearby = disks.filter(b => blocked.includes(b) || b.x + b.r > minX && b.x - b.r < maxX && b.y + b.r > minY && b.y - b.r < maxY);
                for (const handle of [ 20, 8, 2 ]) {
                    const start = {
                        x: from.x + from.tx * handle,
                        y: from.y + from.ty * handle
                    }, end = {
                        x: to.x - to.tx * handle,
                        y: to.y - to.ty * handle
                    };
                    if (!clear(from, start) || !clear(end, to)) continue;
                    const nodes = [ start, end ];
                    for (const b of nearby) for (let i = 0; i < 24; i++) {
                        const a = i * Math.PI / 12, r = b.r + 10, p = {
                            x: b.x + Math.cos(a) * r,
                            y: b.y + Math.sin(a) * r
                        };
                        if (clear(p, p)) nodes.push(p);
                    }
                    const costs = nodes.map(() => Infinity), previous = nodes.map(() => -1), seen = new Set;
                    costs[0] = 0;
                    for (let n = 0; n < nodes.length; n++) {
                        let at = -1;
                        for (let i = 0; i < nodes.length; i++) if (!seen.has(i) && (at < 0 || costs[i] < costs[at])) at = i;
                        if (at < 0 || !Number.isFinite(costs[at])) break;
                        if (at === 1) break;
                        seen.add(at);
                        for (let i = 0; i < nodes.length; i++) {
                            if (seen.has(i)) continue;
                            const next = costs[at] + Math.hypot(nodes[i].x - nodes[at].x, nodes[i].y - nodes[at].y);
                            if (next < costs[i] && clear(nodes[at], nodes[i])) {
                                costs[i] = next;
                                previous[i] = at;
                            }
                        }
                    }
                    if (!Number.isFinite(costs[1])) continue;
                    const path = [];
                    for (let at = 1; at >= 0; at = previous[at]) {
                        path.unshift(nodes[at]);
                        if (at === 0) break;
                    }
                    path.unshift(from);
                    path.push(to);
                    for (const waypoints of [ [ from, ...path.slice(2, -2), to ], path ]) for (const maximum of [ 140, 90, 60, 35, 20, 8, 2 ]) {
                        const tangents = waypoints.map((p, i) => i === 0 ? {
                            x: from.tx,
                            y: from.ty
                        } : i === waypoints.length - 1 ? {
                            x: to.tx,
                            y: to.ty
                        } : (() => {
                            const a = waypoints[i - 1], z = waypoints[i + 1], u = unit(p.x - a.x, p.y - a.y), v = unit(z.x - p.x, z.y - p.y);
                            return unit(u.x + v.x, u.y + v.y);
                        })());
                        let result = "M " + xy(from), valid = true;
                        for (let i = 1; i < waypoints.length && valid; i++) {
                            const a = waypoints[i - 1], z = waypoints[i], h = Math.min(maximum, Math.hypot(z.x - a.x, z.y - a.y) * .38), c = {
                                x: a.x + tangents[i - 1].x * h,
                                y: a.y + tangents[i - 1].y * h
                            }, e = {
                                x: z.x - tangents[i].x * h,
                                y: z.y - tangents[i].y * h
                            };
                            let previous = a;
                            for (let n = 1; n <= 160; n++) {
                                const t = n / 160, u = 1 - t, p = {
                                    x: u * u * u * a.x + 3 * u * u * t * c.x + 3 * u * t * t * e.x + t * t * t * z.x,
                                    y: u * u * u * a.y + 3 * u * u * t * c.y + 3 * u * t * t * e.y + t * t * t * z.y
                                };
                                if (!clear(previous, p)) {
                                    valid = false;
                                    break;
                                }
                                previous = p;
                            }
                            result += ` C ${xy(c)} ${xy(e)} ${xy(z)}`;
                        }
                        if (valid) return result;
                    }
                    let result = "M " + xy(from);
                    for (let i = 1; i < path.length - 1; i++) {
                        const a = path[i - 1], b = path[i], z = path[i + 1], before = Math.hypot(b.x - a.x, b.y - a.y), after = Math.hypot(z.x - b.x, z.y - b.y), cut = Math.min(4, before / 4, after / 4), p = {
                            x: b.x + (a.x - b.x) * cut / (before || 1),
                            y: b.y + (a.y - b.y) * cut / (before || 1)
                        }, q = {
                            x: b.x + (z.x - b.x) * cut / (after || 1),
                            y: b.y + (z.y - b.y) * cut / (after || 1)
                        };
                        result += ` L ${xy(p)} Q ${xy(b)} ${xy(q)}`;
                    }
                    return result + " L " + xy(to);
                }
                return null;
            }
            const first = v.find(e => e.body !== "earth")?.body || "earth";
            const left = map.get(first)?.x < earth.x;
            const direction = first === "moon" ? -1 : outer ? -1 : left ? -1 : 1;
            const launchAngle = outer ? 90 : 270;
            const launchPoint = {
                x: earth.x - earth.r,
                y: earth.y
            };
            points.push({
                ...launchPoint,
                body: "earth",
                label: "Земля · запуск",
                date: m.launchDate
            });
            const failedLaunch = m.outcome === "failure" && ((m.events || []).some(e => /^lf/.test(e.type)) || !(m.route || []).length);
            if (failedLaunch) {
                const end = {
                    x: launchPoint.x - 14 - q * 8,
                    y: earth.y - 15 - q * 5
                };
                add(`M ${xy(launchPoint)} C ${num(launchPoint.x - 10)} ${earth.y} ${num(end.x)} ${num(end.y + 5)} ${xy(end)}`, "failure", false, {
                    body: "earth",
                    contact: "surface"
                });
                points.push({
                    ...end,
                    body: "earth",
                    label: "Неудачный запуск"
                });
                return finish(true);
            }
            const departure = node(earth, earth.r + spacing, earth.r + spacing, launchAngle, direction), ascent = surfaceCurve(earth, departure);
            add(ascent.d, "surface-ascent", m.outcome === "planned", {
                body: "earth",
                startDate: m.launchDate,
                contact: "surface"
            });
            arc(earth, earth.r + spacing, earth.r + spacing, launchAngle - direction * 300, direction * 300, "departure", m.outcome === "planned");
            for (let i = 0; i < v.length; i++) {
                const visit = v[i], b = map.get(visit.body), isFuture = visit.future, nextVisit = v[i + 1], nextBody = nextVisit && map.get(nextVisit.body);
                const last = i === v.length - 1;
                phaseDate = visit.date;
                const captured = visit.types.some(t => [ "oi", "lo", "soi", "sco", "so" ].includes(t));
                const landed = visit.types.some(t => [ "edl", "td", "tdn", "imp", "im", "sl", "sr", "rd", "re" ].includes(t));
                const throughFlyby = visit.types.some(t => [ "fb", "ga" ].includes(t)), directLanding = landed && !captured && !throughFlyby;
                const contact = landed ? contactFor(visit, b) : null;
                if (b.id === "interstellar") {
                    const to = {
                        x: 1968,
                        y: 90 + index * 7,
                        tx: .45,
                        ty: -.9
                    };
                    connect(b, to, isFuture);
                    points.push({
                        ...to,
                        body: b.id,
                        label: "Дальний космос"
                    });
                    continue;
                }
                if (b.id === "sun" || b.id === "earth-trailing") {
                    const sun = map.get("sun"), observatory = b.id === "earth-trailing";
                    const rx = observatory ? m.id === "spitzer" ? 1388 : 1421 : 1040 + q * 80, ry = observatory ? 1430 : 1180 + q * 120, angle = observatory ? -4 : -18;
                    const entry = node(sun, rx, ry, angle, -1);
                    connect(b, entry, isFuture);
                    arc(sun, rx, ry, angle, -360, "heliocentric", isFuture);
                    solarOrbits.push({
                        body: "sun",
                        cx: sun.x,
                        cy: sun.y,
                        rx: rx,
                        ry: ry,
                        future: isFuture,
                        mission: m.id
                    });
                    points.push({
                        ...entry,
                        body: b.id,
                        label: observatory ? "Гелиоцентрическая орбита · " + m.name : "Орбита вокруг Солнца",
                        future: isFuture
                    });
                    currentBody = b.id;
                    continue;
                }
                if (b.id === "earth" && currentBody === "earth") {
                    const rx = b.r + spacing + 3, entry = node(b, rx, rx, launchAngle, direction);
                    connect(b, entry, isFuture);
                    arc(b, rx, rx, launchAngle, direction * (captured ? 360 : 300), captured ? "capture" : "flyby", isFuture);
                    points.push({
                        ...entry,
                        body: "earth",
                        label: captured ? "Околоземная орбита" : "Земля · гравитационный манёвр",
                        date: visit.date,
                        future: isFuture
                    });
                    landAt(visit, b, current, contact, isFuture, throughFlyby, captured, nextVisit);
                    continue;
                }
                const previous = map.get(currentBody), incoming = unit(b.x - previous.x, b.y - previous.y), outgoing = nextBody ? unit(nextBody.x - b.x, nextBody.y - b.y) : incoming;
                const tangent = Math.hypot(incoming.x + outgoing.x, incoming.y + outgoing.y) < .001 ? incoming : unit(incoming.x + outgoing.x, incoming.y + outgoing.y);
                const smallFlyby = Boolean(b.parent) && !captured && b.id !== "moon" && (!landed || !last);
                if (smallFlyby) {
                    const clearance = b.r + 2, entry = {
                        x: b.x - tangent.y * clearance,
                        y: b.y + tangent.x * clearance,
                        tx: tangent.x,
                        ty: tangent.y
                    };
                    connect(b, entry, isFuture);
                    points.push({
                        ...entry,
                        body: b.id,
                        label: b.name,
                        date: visit.date,
                        future: isFuture
                    });
                    const exit = {
                        ...entry,
                        x: entry.x + tangent.x * 2,
                        y: entry.y + tangent.y * 2
                    };
                    add(`M ${xy(entry)} L ${xy(exit)}`, "flyby", isFuture, {
                        body: b.id
                    });
                    landAt(visit, b, entry, contact, isFuture, true, captured, nextVisit);
                    current = exit;
                    currentBody = b.id;
                    continue;
                }
                let dir = outer ? -1 : b.x < previous.x ? -1 : 1, a = 270;
                if (outer && [ "jupiter", "saturn", "uranus", "neptune", "pluto" ].includes(b.id)) a = 90;
                if (outer && Math.abs(current.x - b.x) < b.r * 1.8 && current.y < b.y - b.r) a = 270;
                if (b.kind === "moon") a = b.y < earth.y ? 45 : 270;
                if (b.id === "moon") {
                    a = directLanding ? 90 : 180;
                    dir = 1;
                }
                if (b.id === "earth") {
                    a = currentBody === "moon" ? 285 : 90;
                    dir = 1;
                }
                if (b.parent && b.kind !== "moon") a = b.y < earth.y ? 0 : 180;
                if ([ "l1", "l2" ].includes(b.id)) {
                    a = 0;
                    dir = b.x < earth.x ? -1 : 1;
                }
                const repeated = visitCount.get(b.id) || 0;
                visitCount.set(b.id, repeated + 1);
                const rx = b.r + spacing + repeated * 1.35, ry = [ "l1", "l2" ].includes(b.id) ? 15 + q * 8 : rx;
                const entry = node(b, rx, ry, a, dir);
                if (directLanding) {
                    const inward = unit(b.x - entry.x, b.y - entry.y);
                    entry.tx = inward.x;
                    entry.ty = inward.y;
                }
                connect(b, entry, isFuture);
                points.push({
                    ...entry,
                    body: b.id,
                    label: b.name,
                    date: visit.date,
                    future: isFuture
                });
                if (captured || [ "l1", "l2" ].includes(b.id)) {
                    arc(b, rx, ry, a, dir * 360, [ "l1", "l2" ].includes(b.id) ? "halo" : "capture", isFuture);
                    const scienceCount = Math.min(2, visit.types.filter(t => t === "sco").length);
                    for (let n = 1; n <= scienceCount; n++) {
                        const r = rx + n * 1.25;
                        const save = current;
                        arc(b, r, [ "l1", "l2" ].includes(b.id) ? ry + n * 1.5 : r, a, dir * 360, "science-orbit", isFuture);
                        current = save;
                    }
                } else if (!directLanding) {
                    const sweep = outer && b.r > 30 ? dir * 330 : b.id === "moon" ? 180 : dir * (b.r > 12 ? 290 : 200);
                    arc(b, rx, ry, a, sweep, "flyby", isFuture);
                }
                const landing = landAt(visit, b, entry, contact, isFuture, throughFlyby, captured, nextVisit);
                if (b.id === "moon" && captured && nextBody?.id === "earth") {
                    arc(b, rx, ry, a, dir * 180, "orbit-departure", isFuture);
                    if (landing?.returning) segments.at(-1).guide = true;
                }
                if (landing?.returning) {
                    const ascent = surfaceCurve(b, current, landing.angle);
                    add(ascent.d, "surface-ascent", isFuture || future(landing.launch.date), {
                        body: b.id,
                        startDate: landing.launch.date,
                        eventDate: landing.launch.date,
                        contact: "surface"
                    });
                    usedSurfaceLaunches.add(landing.launch);
                }
            }
            for (const launch of m.events || []) {
                if (launch.type !== "l" || launch.body === "earth" || usedSurfaceLaunches.has(launch)) continue;
                const b = map.get(launch.body), landed = b && surfaceContacts.get(b.id);
                if (!landed || Date.parse(launch.date) < Date.parse(landed.contact.date)) continue;
                const angle = radians(landed.angle + 20), r = b.r + 4, to = {
                    x: b.x + r * Math.cos(angle),
                    y: b.y + r * Math.sin(angle),
                    tx: Math.cos(angle),
                    ty: Math.sin(angle)
                }, ascent = surfaceCurve(b, to, landed.angle);
                add(ascent.d, "surface-ascent", m.outcome === "planned" || future(launch.date), {
                    body: b.id,
                    startDate: launch.date,
                    eventDate: launch.date,
                    guide: true,
                    component: launch.part || "",
                    contact: "surface"
                });
            }
            if (m.id === "galileo") {
                const b = map.get("jupiter"), north = map.get("ganymede"), south = map.get("europa");
                arc({
                    ...b,
                    y: (north.y + south.y) / 2
                }, 122, (south.y - north.y) / 2 + 14, 70, -360, "satellite-tour", false);
                Object.assign(segments.at(-1), {
                    startDate: "1995-12-07",
                    endDate: m.endDate
                });
                add("M 1073 255 Q 1082 270 1093 280", "atmospheric-probe", false, {
                    body: "jupiter",
                    eventDate: "1995-12-07"
                });
                for (const id of [ "io", "ganymede", "callisto", "europa", "amalthea" ]) {
                    const moon = map.get(id);
                    points.push({
                        x: moon.x,
                        y: moon.y,
                        body: id,
                        label: moon.name + " · исследования Galileo"
                    });
                }
            }
            if (m.id === "cassini") {
                const b = map.get("saturn"), north = map.get("aegaeon"), south = map.get("phoebe");
                arc({
                    ...b,
                    y: (north.y + south.y) / 2
                }, 96, (south.y - north.y) / 2 + 13, 80, -360, "satellite-tour", false);
                Object.assign(segments.at(-1), {
                    startDate: "2004-07-01",
                    endDate: m.endDate
                });
                const titan = map.get("titan"), inward = unit(titan.x - 1420, titan.y - 677), landing = surfaceCurve(titan, {
                    x: 1420,
                    y: 677,
                    tx: inward.x,
                    ty: inward.y
                }, 0, true);
                add(landing.d, "huygens-descent", false, {
                    body: "titan",
                    eventDate: "2005-01-14",
                    contact: "surface"
                });
                points.push({
                    ...landing.contact,
                    body: "titan",
                    label: "Титан · Huygens"
                });
                for (const moon of moons.filter(b => b.parent === "saturn" && b.id !== "titan")) points.push({
                    x: moon.x,
                    y: moon.y,
                    body: moon.id,
                    label: moon.name + " · наблюдения Cassini"
                });
            }
            if (m.id === "ulysses") {
                const sun = map.get("sun"), rx = 1760, ry = 1280, angle = 20, entry = node(sun, rx, ry, angle, 1);
                connect(sun, entry, false);
                segments.at(-1).eventDate = null;
                arc(sun, rx, ry, angle, 360, "heliocentric", false);
                solarOrbits.push({
                    body: "sun",
                    cx: sun.x,
                    cy: sun.y,
                    rx: rx,
                    ry: ry,
                    future: false,
                    mission: m.id
                });
                points.push({
                    ...entry,
                    body: "sun",
                    label: "Ulysses · гелиоцентрическая полярная орбита"
                });
            }
            if (m.id === "dart") add("M 724 350 C 731 350 737 354 741 361 Q 748 371 740 382", "component-flyby", false, {
                body: "dimorphos",
                eventDate: "2022-09-26"
            });
            return finish(false);
            function finish(failed) {
                return {
                    path: segments.map(s => s.d).join(" "),
                    solidPath: segments.filter(s => !s.future).map(s => s.d).join(" "),
                    futurePath: segments.filter(s => s.future).map(s => s.d).join(" "),
                    segments: segments,
                    points: points,
                    orbits: orbits,
                    solarOrbits: solarOrbits,
                    legs: legs,
                    sequence: v.map(s => s.body),
                    failed: failed,
                    color: style(m).color,
                    referenceGroup: style(m).group
                };
            }
        }
        return {
            routeFor: routeFor,
            sequence: m => visits(m).map(v => v.body),
            visits: visits,
            markers: markers,
            style: style,
            version: "8.0.0",
            reference: "https://popchart.co/cdn/shop/files/Space36x24_HiRes.jpg?v=1792428404"
        };
    }
    window.ATLAS_GEOMETRY = {
        create: create,
        bodies: bodies,
        markers: markers,
        style: style,
        colors: C
    };
})();