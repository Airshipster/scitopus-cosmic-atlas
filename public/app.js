(() => {
    "use strict";
    const I = window.ATLAS_I18N, tr = I.text;
    const D = window.ATLAS_DATA;
    const $ = id => document.getElementById(id);
    if (!D || !Array.isArray(D.missions) || !D.missions.length) {
        $("fatalError").hidden = false;
        return;
    }
    const NS = "http://www.w3.org/2000/svg";
    const OUTCOMES = {
        success: "Завершена успешно",
        partial: "Частичный успех",
        failure: "Неудачная миссия",
        ongoing: "Продолжается",
        planned: "Запланирована",
        unknown: "Не уточнено"
    };
    const TYPES = {
        orbiter: "Орбитальный аппарат",
        flyby: "Пролёт",
        impactor: "Ударный аппарат",
        observatory: "Обсерватория",
        lander: "Посадочный аппарат",
        probe: "Зонд",
        balloon: "Аэростат",
        drone: "Летательный аппарат",
        rover: "Планетоход",
        hopper: "Прыгающий аппарат",
        "sample-return": "Возврат образцов",
        crewed: "Пилотируемая миссия",
        return: "Возвращение",
        escape: "Уход в дальний космос",
        test: "Испытание"
    };
    const EVENT_NAMES = {
        l: "Запуск",
        launch: "Запуск",
        fb: "Пролёт",
        oi: "Выход на орбиту",
        edl: "Спуск и посадка",
        td: "Касание поверхности",
        imp: "Столкновение",
        im: "Столкновение",
        i: "Столкновение",
        eom: "Завершение миссии",
        nom: "Конец основной программы",
        los: "Потеря связи",
        so: "Научная орбита",
        app: "Сближение",
        ap: "Сближение",
        sep: "Разделение",
        rd: "Возвращение",
        re: "Возвращение",
        sr: "Возврат образцов",
        ga: "Гравитационный манёвр",
        lf: "Неудачный запуск",
        lfai: "Неудачный запуск",
        lo: "Выход на орбиту",
        pl: "Посадка",
        la: "Запуск",
        sl: "Мягкая посадка",
        lfby: "Пролёт",
        soi: "Выход на орбиту",
        e: "Событие"
    };
    Object.assign(EVENT_NAMES, {
        toi: "Выход на перелётную орбиту",
        obs: "Наблюдения",
        ev: "Событие",
        ae: "Вход в атмосферу",
        tc: "Манёвр / перелёт",
        dsc: "Спуск",
        tos: "Операции миссии (ToS)",
        sco: "Научная орбита",
        eva: "Выход в открытый космос",
        sc: "Сбор образцов",
        doc: "Встреча аппаратов",
        tdn: "Касание поверхности",
        enc: "Этап сближения",
        ft: "Прохождение",
        tr: "Переход",
        pom: "Предполагаемое завершение",
        arr: "Прибытие",
        ex: "Выход / выезд",
        dep: "Отправление",
        mal: "Неисправность",
        deo: "Орбита для спуска",
        loc: "Местоположение"
    });
    const BODIES = window.ATLAS_GEOMETRY.bodies;
    for (const b of [ ...BODIES, ...window.ATLAS_GEOMETRY.markers ]) b.name = tr(b.id === "earth-trailing" ? "Орбиты Spitzer / Kepler вокруг Солнца" : b.name);
    const EXTRA = I.lang === "ru" ? window.ATLAS_EXTRA_MAP?.bodies || [] : [], extraByKey = new Map(EXTRA.map(b => [ b.key, b ]));
    const bodyById = new Map([ ...BODIES, ...window.ATLAS_GEOMETRY.markers, ...EXTRA ].map(b => [ b.id, b ]));
    const bodyAliases = {
        sol: "sun",
        luna: "moon",
        solarsystem: "interstellar",
        space: "interstellar",
        escape: "interstellar",
        outer: "interstellar",
        asteroids: "asteroid",
        smallbody: "asteroid",
        smallbodies: "asteroid",
        comets: "comet",
        ceres: "asteroid",
        vesta: "asteroid",
        bennu: "asteroid",
        ryugu: "asteroid",
        didymos: "asteroid",
        dimorphos: "asteroid",
        apophis: "asteroid",
        psyche: "asteroid",
        ganymede: "jupiter",
        europa: "jupiter",
        callisto: "jupiter",
        io: "jupiter",
        titan: "saturn",
        enceladus: "saturn",
        phobos: "mars",
        deimos: "mars",
        triton: "neptune",
        charon: "pluto"
    };
    const normalizeBody = v => {
        const s = String(v || "").toLowerCase().replace(/[ _-]/g, "");
        return bodyById.has(s) ? s : bodyAliases[s] || null;
    };
    const esc = x => tr(x).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
    function safeUrl(u) {
        try {
            const a = new URL(u);
            return [ "https:", "http:" ].includes(a.protocol) ? a.href : "#";
        } catch {
            return "#";
        }
    }
    function imageUrl(u) {
        if (typeof u !== "string") return null;
        if (window.ATLAS_IMAGES?.[u]) return window.ATLAS_IMAGES[u];
        return /^assets\/[a-zA-Z0-9_.\-/]+$/.test(u) || /^data:image\/(png|jpeg|webp);base64,/.test(u) ? u : null;
    }
    function svgEl(name, attrs = {}, text) {
        const n = document.createElementNS(NS, name);
        for (const [k, v] of Object.entries(attrs)) if (v !== null && v !== undefined) n.setAttribute(k, k === "aria-label" ? tr(v) : String(v));
        if (text !== undefined) n.textContent = tr(text);
        return n;
    }
    function yearOf(d) {
        const match = String(d || "").match(/^(\d{4})/);
        return match ? Number(match[1]) : null;
    }
    function dateText(d) {
        const s = String(d || "");
        if (!s) return "Дата не указана";
        if (s.includes("..")) return s.split("..").map(dateText).join(" — ");
        const rel = s.match(/^l\+([\d.]+)\s*(d|dy|h|hr|mo|mon|y|yr)$/i);
        if (rel) {
            const u = {
                d: "дн.",
                dy: "дн.",
                h: "ч.",
                hr: "ч.",
                mo: "мес.",
                mon: "мес.",
                y: "г.",
                yr: "г."
            }[rel[2].toLowerCase()];
            return `Запуск + ${rel[1]} ${u}`;
        }
        if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
            const x = new Date(s + "T12:00:00Z");
            if (Number.isFinite(x.valueOf())) return new Intl.DateTimeFormat(I.lang, {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC"
            }).format(x);
        }
        if (/^\d{4}-\d{2}$/.test(s)) {
            const x = new Date(s + "-01T12:00:00Z");
            if (Number.isFinite(x.valueOf())) return new Intl.DateTimeFormat(I.lang, {
                month: "long",
                year: "numeric",
                timeZone: "UTC"
            }).format(x);
        }
        return s;
    }
    const missions = D.missions.map((m, i) => ({
        ...m,
        longName: I.aliases(m.longName),
        _i: i,
        id: String(m.id),
        events: Array.isArray(m.events) ? m.events : [],
        destinations: (m.destinations || []).map(normalizeBody).filter(Boolean),
        types: m.types || [],
        launchYear: Number(m.launchYear) || yearOf(m.launchDate),
        outcome: OUTCOMES[m.outcome] ? m.outcome : "unknown",
        image: imageUrl(m.image)
    }));
    const missionById = new Map(missions.map(m => [ m.id, m ]));
    const T = window.ATLAS_TIMELINE, NOW = Date.now(), timeBounds = T.bounds(missions, NOW), CURRENT_YEAR = timeBounds.currentYear, PLAN_YEAR = timeBounds.planYear;
    const plannedCount = missions.filter(m => m.outcome === "planned").length;
    const DEFAULT_SPEED = .5, DEFAULT_SORT = I.lang === "ru" ? "videos" : "oldest";
    const state = {
        query: "",
        destination: "all",
        agency: "all",
        outcome: "all",
        year: CURRENT_YEAR,
        includePlans: false,
        sort: DEFAULT_SORT,
        object: "all",
        selected: null,
        hovered: null,
        playMode: "overview",
        speed: DEFAULT_SPEED,
        showExtras: false
    };
    let videos = null, inspectedObject = null, renderer = null, playback = null, hoveredBody = null, cameraFrame = 0, mapClicks = null;
    const preferenceKey = "scitopus.cosmic-atlas.session.v7." + I.lang;
    try {
        const saved = JSON.parse(sessionStorage.getItem(preferenceKey) || "null");
        if (saved?.v === 7) {
            if ([ "oldest", "newest", "name", "videos" ].includes(saved.sort)) state.sort = saved.sort;
            if ([ 1 / 365.2425, 1 / 12, .5, 1, 5, 10 ].includes(saved.speed)) state.speed = saved.speed;
        }
        if (/^#(?:mission|object)=/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    } catch {}
    function savePreferences() {
        try {
            sessionStorage.setItem(preferenceKey, JSON.stringify({
                v: 7,
                speed: state.speed,
                sort: state.sort
            }));
        } catch {}
    }
    let visible = [], drawn = new Map, lastFocused = null, highlightedId = null, highlightedSelection = null, tooltipKey = null;
    const tileCache = new Map;
    let catalogueIds = [];
    const CHART_HEIGHT = 875, CHART_ASPECT = 2e3 / CHART_HEIGHT;
    const box = {
        x: 0,
        y: 0,
        w: 2e3,
        h: CHART_HEIGHT
    };
    let cameraAspect = CHART_ASPECT, lastMobile = null;
    const svg = $("atlasSvg"), frame = $("map"), stage = $("atlasStage"), mapLayout = frame.parentElement, toolbar = stage.querySelector(".map-toolbar");
    const resetTrack = document.createElement("div");
    resetTrack.id = "resetTrack";
    resetTrack.className = "reset-track";
    resetTrack.append($("floatingReset"));
    toolbar.after(resetTrack);
    const iconBodies = Array.isArray(D.bodies) ? D.bodies : Object.entries(D.bodies || {}).map(([id, b]) => ({
        ...b,
        id: id
    }));
    const bodyImage = id => {
        const b = iconBodies.find(b => normalizeBody(b.id) === id);
        return imageUrl(b?.image || b?.src || b?.icon);
    };
    const keyCountry = c => ({
        US: "США",
        USA: "США",
        "United States": "США",
        SU: "СССР",
        USSR: "СССР",
        "Soviet Union": "СССР",
        RU: "Россия",
        Russia: "Россия",
        CN: "Китай",
        China: "Китай",
        EU: "Европа",
        Europe: "Европа",
        JP: "Япония",
        Japan: "Япония",
        IN: "Индия",
        India: "Индия",
        AE: "ОАЭ",
        UAE: "ОАЭ",
        "United Arab Emirates": "ОАЭ",
        KR: "Южная Корея",
        "South Korea": "Южная Корея",
        IL: "Израиль",
        Israel: "Израиль",
        Germany: "Германия",
        Italy: "Италия",
        France: "Франция",
        "United Kingdom": "Великобритания",
        Canada: "Канада"
    }[c] || c);
    const agencyText = m => {
        const val = Array.isArray(m.agencies) && m.agencies.length ? m.agencies.map(a => typeof a === "string" ? a : a.name || a.code).filter(Boolean).join(" / ") : m.agency;
        return String(val || m.country || "Не указано");
    };
    const countryText = m => {
        const val = Array.isArray(m.countries) && m.countries.length ? m.countries : [ m.country ];
        return val.filter(Boolean).map(c => keyCountry(typeof c === "string" ? c : c.name || c.code)).join(" / ");
    };
    const targetNames = m => {
        if (m.orbitPoint) return "Солнце — Земля " + m.orbitPoint;
        return [ ...new Set(m.destinations) ].map(d => bodyById.get(d)?.name).filter(Boolean).join(" · ") || "Назначение не уточнено";
    };
    function bodyType(b) {
        if (!b) return "";
        if (b.extra) return b.kind;
        if (b.id === "sun") return "Звезда";
        if ([ "l1", "l2" ].includes(b.id)) return "Точка Лагранжа";
        if (b.id === "ceres" || b.id === "pluto") return "Карликовая планета";
        if (b.id === "earth-trailing") return "Область гелиоцентрических орбит";
        if (b.id === "interstellar") return "Область дальнего космоса";
        if (b.id === "asteroid") return "Группа малых тел";
        if (b.id === "comet") return "Группа комет";
        if (b.id === "moon" || b.kind === "moon") return "Естественный спутник";
        if (b.kind === "comet") return "Комета";
        if (b.kind === "asteroid") return "Астероид";
        return "Планета";
    }
    function palette(m) {
        return geometry.style(m).color;
    }
    const geometry = window.ATLAS_GEOMETRY.create(missions, BODIES);
    function routeFor(m) {
        return geometry.routeFor(m);
    }
    function makeBodies() {
        const bg = $("backgroundLayer"), layer = $("bodyLayer");
        const sun = BODIES[0], clip = svgEl("clipPath", {
            id: "clip-sun"
        });
        clip.append(svgEl("circle", {
            cx: sun.x,
            cy: sun.y,
            r: sun.r
        }));
        svg.querySelector("defs").append(clip);
        const sunGroup = svgEl("g", {
            "data-body": "sun",
            class: "body-group",
            role: "button",
            tabindex: "0",
            "aria-label": "Показать миссии: Солнце"
        });
        sunGroup.append(svgEl("title", {}, "Солнце · звезда"));
        sunGroup.append(svgEl("circle", {
            cx: sun.x,
            cy: sun.y,
            r: sun.r,
            fill: "url(#sunFill)"
        }));
        sunGroup.append(svgEl("text", {
            x: 45,
            y: 406,
            class: "body-name",
            transform: "rotate(-90 45 406)"
        }, "СОЛНЦЕ"));
        bg.append(sunGroup);
        bg.append(svgEl("text", {
            x: 195,
            y: 51,
            class: "region-label"
        }, "ВНУТРЕННЯЯ СИСТЕМА"));
        bg.append(svgEl("path", {
            d: "M 195 65 H 715",
            class: "region-rule"
        }));
        bg.append(svgEl("text", {
            x: 950,
            y: 51,
            class: "region-label"
        }, "ВНЕШНЯЯ СИСТЕМА"));
        bg.append(svgEl("path", {
            d: "M 950 65 H 1740",
            class: "region-rule"
        }));
        BODIES.filter(b => b.id !== "sun").forEach(b => {
            const g = svgEl("g", {
                "data-body": b.id,
                class: "body-group",
                role: "button",
                tabindex: "0",
                "aria-label": `Показать миссии: ${b.name}`
            });
            g.append(svgEl("title", {}, bodyType(b) + " · " + b.name));
            const c = svgEl("clipPath", {
                id: `clip-${b.id}`
            });
            c.append(svgEl("circle", {
                cx: b.x,
                cy: b.y,
                r: b.r
            }));
            svg.querySelector("defs").append(c);
            const image = bodyImage(b.id);
            if (b.id === "saturn" && image) {
                $("planetArtLayer").append(svgEl("image", {
                    "data-body": b.id,
                    href: image,
                    x: b.x - b.r * 2.517,
                    y: b.y - b.r,
                    width: b.r * 5.034,
                    height: b.r * 2,
                    transform: `rotate(45 ${b.x} ${b.y})`,
                    "pointer-events": "none"
                }));
                g.append(svgEl("circle", {
                    cx: b.x,
                    cy: b.y,
                    r: b.r,
                    fill: "transparent",
                    class: "body-circle"
                }));
            } else {
                g.append(svgEl("circle", {
                    cx: b.x,
                    cy: b.y,
                    r: b.r,
                    fill: b.color,
                    class: "body-circle"
                }));
                if (image) g.append(svgEl("image", {
                    href: image,
                    x: b.x - b.r,
                    y: b.y - b.r,
                    width: b.r * 2,
                    height: b.r * 2,
                    "clip-path": `url(#clip-${b.id})`,
                    preserveAspectRatio: "xMidYMid slice"
                }));
                if (b.r > 12 && b.id !== "jupiter") g.append(svgEl("circle", {
                    cx: b.x,
                    cy: b.y,
                    r: b.r,
                    fill: "url(#planetShade)",
                    "pointer-events": "none"
                }));
            }
            const art = svgEl("g", {
                "data-body": b.id,
                "pointer-events": "none"
            });
            for (const child of [ ...g.children ]) if ([ "circle", "image" ].includes(child.tagName)) art.append(child);
            $("planetArtLayer").append(art);
            g.append(svgEl("circle", {
                cx: b.x,
                cy: b.y,
                r: Math.max(b.r, 8),
                fill: "transparent",
                stroke: "none",
                "pointer-events": "all"
            }));
            const fontClass = b.r < 13 ? "moon-name" : "body-name";
            if (b.id === "moon") g.append(svgEl("text", {
                x: b.x + 18,
                y: b.y - 7,
                class: fontClass
            }, b.name.toUpperCase())); else if (b.id === "interstellar") g.append(svgEl("text", {
                x: b.x - 12,
                y: b.y - 13,
                class: "moon-name",
                "text-anchor": "end"
            }, b.name.toUpperCase())); else if ([ "l1", "l2" ].includes(b.id)) {
                const lx = b.id === "l1" ? b.x - 9 : b.x + 11, ly = b.id === "l1" ? b.y + 82 : b.y - 63;
                g.append(svgEl("path", {
                    d: "M " + b.x + " " + b.y + " V " + (ly - 3) + " H " + lx,
                    class: "minor-leader"
                }));
                g.append(svgEl("text", {
                    x: lx,
                    y: ly,
                    class: "moon-name",
                    "text-anchor": b.id === "l1" ? "end" : "start"
                }, b.name.toUpperCase()));
            } else if ([ "asteroid", "comet" ].includes(b.id)) g.append(svgEl("text", {
                x: b.x + 15,
                y: b.y + (b.id === "asteroid" ? 12 : -13),
                class: "moon-name"
            }, b.name.toUpperCase())); else g.append(svgEl("text", {
                x: b.x,
                y: b.y + b.r + 30,
                class: fontClass
            }, b.name.toUpperCase()));
            if (b.id === "earth") g.append(svgEl("text", {
                x: b.x,
                y: b.y + b.r + 49,
                class: "body-subtitle"
            }, "НАЧАЛО ВСЕХ ПУТЕШЕСТВИЙ"));
            layer.append(g);
        });
        geometry.markers.forEach(b => {
            const g = svgEl("g", {
                "data-body": b.id,
                class: "minor-body",
                role: "button",
                tabindex: "0",
                "aria-label": "Показать миссии: " + b.name
            });
            g.append(svgEl("title", {}, bodyType(b) + " · " + b.name));
            g.append(svgEl("circle", {
                cx: b.x,
                cy: b.y,
                r: Math.max(b.r, 9),
                fill: "transparent",
                class: "minor-hit"
            }));
            if (b.kind === "asteroid" && b.id !== "ceres") {
                const r = Math.max(3.6, b.r);
                g.append(svgEl("path", {
                    d: "M " + (b.x - r) + " " + (b.y - r * .2) + " l " + r * .5 + " " + -r * .8 + " " + r * 1.1 + " " + r * .2 + " " + r * .45 + " " + r * .9 + " " + -r * .6 + " " + r * .8 + " " + -r * 1.1 + " " + -r * .15 + " Z",
                    fill: "#b9b498",
                    stroke: "#ddd5ae",
                    "stroke-width": .65,
                    "pointer-events": "none"
                }));
            } else g.append(svgEl("circle", {
                cx: b.x,
                cy: b.y,
                r: b.r,
                fill: b.kind === "comet" ? "#b9d6df" : b.kind === "waypoint" ? "#172125" : "#d8d9d4",
                stroke: b.kind === "comet" ? "#b9d6df" : "#d8d9d4",
                "stroke-width": .7
            }));
            if (b.kind === "comet") g.append(svgEl("path", {
                d: "M " + (b.x + 3) + " " + (b.y - 3) + " l 8 -9",
                stroke: "#90bbc7",
                "stroke-width": .7
            }));
            const art = svgEl("g", {
                "data-body": b.id,
                "pointer-events": "none"
            });
            for (const child of [ ...g.children ]) if (child.tagName === "path" || child.tagName === "circle" && !child.classList.contains("minor-hit")) art.append(child);
            $("planetArtLayer").append(art);
            if (b.labelX !== undefined) {
                if (Math.abs(b.labelY - b.y) > 19) g.append(svgEl("path", {
                    d: "M " + b.x + " " + b.y + " V " + (b.labelY - 3) + " H " + b.labelX,
                    class: "minor-leader"
                }));
                g.append(svgEl("text", {
                    x: b.labelX,
                    y: b.labelY,
                    class: "minor-body-label " + ([ "eurybates", "polymele", "leucus", "orus", "patroclus" ].includes(b.id) ? "quiet-label" : ""),
                    "text-anchor": b.labelAnchor || "end"
                }, b.name));
            }
            layer.append(g);
        });
        if (EXTRA.length) {
            const art = svgEl("g", {
                class: "extra-map"
            }), labels = svgEl("g", {
                class: "extra-map"
            });
            for (const region of window.ATLAS_EXTRA_MAP.regions || []) {
                art.append(svgEl("path", {
                    d: region.d,
                    class: "extra-region"
                }));
                labels.append(svgEl("text", {
                    x: region.x,
                    y: region.y,
                    class: "extra-map-heading",
                    "text-anchor": region.anchor || "middle"
                }, region.name));
            }
            for (const b of EXTRA) {
                const g = svgEl("g", {
                    "data-body": b.id,
                    role: "button",
                    tabindex: 0,
                    "aria-label": b.name
                });
                g.append(svgEl("circle", {
                    cx: b.x,
                    cy: b.y,
                    r: Math.max(8, b.r),
                    fill: "transparent",
                    "pointer-events": "all"
                }));
                art.append(svgEl("circle", {
                    cx: b.x,
                    cy: b.y,
                    r: b.r,
                    class: "extra-body",
                    "data-body": b.id
                }));
                g.append(svgEl("text", {
                    x: b.labelX,
                    y: b.labelY,
                    class: "extra-map-label " + (b.quiet ? "quiet-label" : ""),
                    "text-anchor": b.labelAnchor || "start"
                }, b.name));
                labels.append(g);
            }
            $("planetArtLayer").append(art);
            $("bodyLayer").append(labels);
        }
    }
    function makeRoutes() {
        const layer = $("routeLayer");
        missions.forEach(m => {
            const r = routeFor(m), g = svgEl("g", {
                class: "route-group",
                "data-mission": m.id,
                "data-reference-group": r.referenceGroup || ""
            });
            if (r.solidPath) g.append(svgEl("path", {
                d: r.solidPath,
                stroke: r.color,
                class: "route-line " + (r.failed ? "failed-route" : "")
            }));
            if (r.futurePath) g.append(svgEl("path", {
                d: r.futurePath,
                stroke: r.color,
                class: "route-line future-route"
            }));
            g.append(svgEl("path", {
                d: r.path,
                class: "route-hit"
            }));
            if (r.failed) {
                const p = r.points.at(-1);
                g.append(svgEl("path", {
                    d: "M " + (p.x - 3) + " " + (p.y - 3) + " l 6 6 m -6 0 l 6 -6",
                    stroke: r.color,
                    "stroke-width": 1,
                    opacity: .5
                }));
            }
            layer.append(g);
            drawn.set(m.id, {
                ...r,
                g: g
            });
        });
        const occupied = BODIES.map(b => ({
            x: b.x - b.r - 12,
            y: b.y - b.r - 25,
            w: b.r > 12 ? b.r * 2 + 24 : 150,
            h: b.r * 2 + 70
        }));
        for (const b of EXTRA.filter(b => !b.quiet)) {
            const w = b.name.length * 5 + 12;
            occupied.push({
                x: b.labelX - (b.labelAnchor === "end" ? w : 0),
                y: b.labelY - 12,
                w: w,
                h: 18
            });
        }
        geometry.markers.forEach(b => occupied.push({
            x: b.x - b.name.length * 5 - 15,
            y: b.y - 20,
            w: b.name.length * 5 + 30,
            h: 30
        }));
        const major = /^(Voyager [12]|Pioneer 1[01]|Ulysses|Mariner 10|Cassini-Huygens|Galileo|New Horizons|Rosetta|MESSENGER|Dawn|Hayabusa 2|Juno|Parker Solar Probe|Bepi Colombo|Solar Orbiter|JUICE|Europa Clipper|JWST|Lucy|Psyche|DART|Viking 1|Venera 9|Giotto|Luna 3)$/;
        missions.filter(m => major.test(m.name)).forEach(m => {
            const r = drawn.get(m.id), line = r.g.querySelector(".route-hit"), length = line.getTotalLength();
            for (const fraction of m.id === "ulysses" ? [ .12, .08, .04, .02 ] : [ .63, .45, .77, .3, .86 ]) {
                const p = line.getPointAtLength(length * fraction), rect = {
                    x: p.x + 7,
                    y: p.y - 17,
                    w: m.name.length * 5.5 + 10,
                    h: 16
                };
                if (rect.x < 190 || rect.x + rect.w > 1960 || rect.y < 75 || rect.y > 840 || occupied.some(o => rect.x < o.x + o.w && rect.x + rect.w > o.x && rect.y < o.y + o.h && rect.y + rect.h > o.y)) continue;
                const g = svgEl("g", {
                    class: "route-caption",
                    "pointer-events": "none"
                });
                g.append(svgEl("circle", {
                    cx: p.x,
                    cy: p.y,
                    r: 1.8,
                    fill: palette(m)
                }));
                g.append(svgEl("text", {
                    x: rect.x,
                    y: rect.y + 10
                }, m.name));
                $("annotationLayer").append(g);
                r.caption = g;
                occupied.push(rect);
                break;
            }
        });
    }
    const agencyNames = m => (m.agencies || []).map(a => typeof a === "string" ? a : a.name || a.code).filter(Boolean);
    function agencyOptions() {
        const values = [ ...new Set(missions.flatMap(m => agencyNames(m).length ? agencyNames(m) : [ m.agency ]).filter(Boolean)) ].sort((a, b) => a.localeCompare(b));
        values.forEach(v => {
            const op = document.createElement("option");
            op.value = v;
            op.textContent = v;
            $("agency").append(op);
        });
        BODIES.filter(b => ![ "l1", "l2" ].includes(b.id)).forEach(b => {
            const op = document.createElement("option");
            op.value = b.id;
            op.textContent = b.name;
            $("destination").append(op);
        });
    }
    let exactSearchKey = "", exactSearchIds = new Set;
    const programmePrefixes = new Set([ "voyager", "pioneer", "apollo", "venera", "luna", "mariner", "ranger", "surveyor", "exomars" ]);
    function inProgramme(m, key) {
        return m.id.startsWith(key) && (key !== "luna" || !m.id.startsWith("lunar"));
    }
    function exactMissionIds(query) {
        const key = Boolean(videos?.data) + "@" + query;
        if (key !== exactSearchKey) {
            exactSearchKey = key;
            const compact = v => String(v).normalize("NFKC").toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9]/g, "");
            exactSearchIds = new Set(missions.filter(m => programmePrefixes.has(query) ? inProgramme(m, query) : compact(m.name) === compact(query)).map(m => m.id));
            if (!programmePrefixes.has(query)) for (const id of videos?.exactMissions(query) || []) exactSearchIds.add(id);
        }
        return exactSearchIds;
    }
    function matches(m) {
        if (state.object !== "all" && !drawn.get(m.id)?.points.some(p => p.body === state.object)) return false;
        if (!state.includePlans && m.outcome === "planned") return false;
        if (m.launchYear && m.launchYear > state.year) return false;
        if (state.destination !== "all" && !m.destinations.includes(state.destination)) return false;
        if (state.agency !== "all" && !agencyNames(m).includes(state.agency) && m.agency !== state.agency) return false;
        if (state.outcome !== "all" && m.outcome !== state.outcome) return false;
        if (state.query) {
            const text = [ m.name, m.longName, m.description, agencyText(m), countryText(m), targetNames(m), ...(m.destDetails || []).map(d => typeof d === "string" ? d : JSON.stringify(d)) ].join(" ").toLowerCase();
            const aliases = {
                "вояджер": "voyager",
                "аполло": "apollo",
                "аполлон": "apollo",
                "маринер": "mariner",
                "спитцер": "spitzer",
                "спитзер": "spitzer",
                "кеплер": "kepler",
                "кассини": "cassini",
                "галилео": "galileo",
                "пионер": "pioneer",
                "розетта": "rosetta",
                "джуно": "juno",
                "юнона": "juno"
            };
            const query = state.query.replace(/вояджер|аполлон|аполло|маринер|спитцер|спитзер|кеплер|кассини|галилео|пионер|розетта|джуно|юнона/g, v => aliases[v]);
            const exact = exactMissionIds(query);
            if (exact.size) return exact.has(m.id);
            const compact = v => String(v).normalize("NFKC").replace(/ё/g, "е").replace(/[^a-zа-я0-9]/g, "");
            if (!compact(text).includes(compact(query)) && !videos?.matchesMission(m.id, state.query)) return false;
        }
        return true;
    }
    function missionTile(m) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "mission-tile";
        el.dataset.id = m.id;
        el.setAttribute("aria-pressed", String(state.selected === m.id));
        el.setAttribute("aria-label", `${m.name}, ${m.launchYear || "дата не указана"}. ${OUTCOMES[m.outcome]}. ${targetNames(m)}`);
        el.title = `${m.name} · ${targetNames(m)}`;
        el.innerHTML = `<span class="mission-image">${m.image ? `<img draggable="false" src="${esc(m.image)}" alt="" loading="lazy" decoding="async">` : '<span class="mission-placeholder">Нет изображения</span>'}</span><span class="mission-name">${esc(m.name)}</span><span class="mission-meta"><span>${esc(m.launchYear || "—")}</span><span class="mission-state ${m.outcome}" aria-hidden="true"></span></span>`;
        I.localize(el);
        videos?.decorateTile(el, "m:" + m.id);
        return el;
    }
    function update() {
        state.year = Math.min(state.includePlans ? PLAN_YEAR : CURRENT_YEAR, Math.max(1958, state.year));
        savePreferences();
        $("missionScope").hidden = state.includePlans;
        $("missionScope").textContent = I.lang === "en" ? "Planned hidden: " + plannedCount : "Планы скрыты: " + plannedCount;
        $("objectFilter").hidden = state.object === "all";
        $("objectFilter").textContent = state.object === "all" ? "" : bodyType(bodyById.get(state.object)) + " · " + (bodyById.get(state.object)?.name || state.object);
        visible = missions.filter(matches).sort((a, b) => state.sort === "name" ? a.name.localeCompare(b.name) : state.sort === "videos" ? (videos?.count("m:" + b.id) || 0) - (videos?.count("m:" + a.id) || 0) || (a.launchYear || 9999) - (b.launchYear || 9999) : state.sort === "newest" ? (b.launchYear || 9999) - (a.launchYear || 9999) : (a.launchYear || 9999) - (b.launchYear || 9999));
        const ids = new Set(visible.map(m => m.id));
        drawn.forEach((r, id) => {
            r.g.classList.toggle("is-hidden", !ids.has(id));
            if (r.caption) r.caption.style.display = ids.has(id) ? "" : "none";
        });
        const nextIds = visible.map(m => m.id), grid = $("missionGrid");
        for (const id of catalogueIds) if (!ids.has(id)) tileCache.get(id)?.remove();
        let cursor = grid.firstElementChild;
        for (const m of visible) {
            let tile = tileCache.get(m.id);
            if (!tile) {
                tile = missionTile(m);
                tileCache.set(m.id, tile);
            }
            const pressed = String(state.selected === m.id);
            if (tile.getAttribute("aria-pressed") !== pressed) tile.setAttribute("aria-pressed", pressed);
            if (tile === cursor) cursor = cursor.nextElementSibling; else grid.insertBefore(tile, cursor);
        }
        catalogueIds = nextIds;
        $("visibleCount").textContent = `${visible.length} из ${missions.length} миссий`;
        $("catalogueCaption").textContent = I.lang === "en" ? `${visible.length} mission${visible.length === 1 ? "" : "s"} · Launches through ${state.year} · Select a spacecraft to follow its journey.` : `${visible.length} миссий · Запуски до ${state.year} года · Выберите аппарат, чтобы проследить его путь.`;
        $("mapEmpty").hidden = visible.length > 0;
        $("catalogueEmpty").hidden = visible.length > 0;
        $("yearValue").value = state.year;
        $("yearValue").textContent = state.year;
        document.querySelectorAll("[data-body]").forEach(g => g.classList.toggle("is-target", g.dataset.body === state.destination || g.dataset.body === state.object));
        for (const id of [ "visibleCount", "catalogueCaption", "objectFilter" ]) I.localize($(id));
        if (state.selected && !ids.has(state.selected)) closeInspector(); else highlight(state.selected, true);
        updateClearControl();
        renderer?.invalidate();
    }
    function updateClearControl() {
        const changed = Boolean(inspectedObject || state.selected || state.object !== "all" || state.query || state.destination !== "all" || state.agency !== "all" || state.outcome !== "all" || state.year !== CURRENT_YEAR || state.includePlans || state.showExtras || state.speed !== DEFAULT_SPEED || state.sort !== DEFAULT_SORT || state.playMode !== "overview" || box.w < 1999 || Math.abs(box.x) > .5 || playback && !playback.full);
        $("clearMap").disabled = !changed;
        $("resetFilters").disabled = !changed;
        $("floatingReset").hidden = !changed;
        $("floatingReset").disabled = !changed;
        toolbar.classList.toggle("has-reset", changed);
    }
    function highlight(id, force = false) {
        if (!force && highlightedId === (id || null) && highlightedSelection === state.selected) return;
        highlightedId = id || null;
        highlightedSelection = state.selected;
        if (renderer?.ready) {
            renderer.request();
            return;
        }
        const layer = $("highlightLayer");
        layer.replaceChildren();
        const r = id && drawn.get(id);
        $("routeLayer").classList.toggle("routes-muted", Boolean(r));
        $("annotationLayer").classList.toggle("annotations-muted", Boolean(r));
        if (!r || r.g.classList.contains("is-hidden")) return;
        for (const [d, extra] of [ [ r.solidPath, "" ], [ r.futurePath, "future-route" ] ]) {
            if (!d) continue;
            const emphasized = svgEl("path", {
                d: d,
                class: "selected-route " + extra
            });
            emphasized.style.stroke = r.color;
            layer.append(emphasized);
        }
        if (id !== state.selected) return;
        r.points.forEach(p => layer.append(svgEl("circle", {
            cx: p.x,
            cy: p.y,
            r: 3.5,
            class: "selected-node " + (p.future ? "future-node" : "")
        })));
        const m = missionById.get(id), solar = r.solarOrbits?.at(-1), p = solar ? {
            x: solar.cx + solar.rx - 15,
            y: solar.rx > 1300 ? 200 : solar.cy
        } : Array.from(r.points).reverse().find(p => p.x > 160 && p.x < 1920 && p.y > 25 && p.y < 825) || r.points[0];
        layer.append(svgEl("text", {
            x: p.x + 10,
            y: p.y - 8,
            class: "selected-label"
        }, m.name));
    }
    function eventLabel(e) {
        const raw = String(e.type || "").toLowerCase();
        return EVENT_NAMES[raw] || e.typeName || e.rawType || "Событие";
    }
    function eventBody(e) {
        const b = bodyById.get(normalizeBody(e.body));
        const names = {
            Earth: "Земля",
            Sun: "Солнце",
            Moon: "Луна",
            Mercury: "Меркурий",
            Venus: "Венера",
            Mars: "Марс",
            Jupiter: "Юпитер",
            Saturn: "Сатурн",
            Uranus: "Уран",
            Neptune: "Нептун",
            Pluto: "Плутон",
            Titan: "Титан",
            Europa: "Европа",
            Ganymede: "Ганимед",
            Callisto: "Каллисто",
            Io: "Ио",
            Enceladus: "Энцелад",
            Triton: "Тритон",
            Phobos: "Фобос",
            Deimos: "Деймос",
            "Sun–Earth L2": "Солнце — Земля L₂",
            ET: "Межзвёздная среда",
            Asteroid: "Астероид",
            Comet: "Комета"
        };
        return names[e.targetName] || e.targetName || b?.name || e.rawLocation || "";
    }
    function selectMission(id, origin) {
        const m = missionById.get(id);
        if (!m) return;
        inspectedObject = null;
        state.selected = id;
        $("closeInspector").setAttribute("aria-label", tr("Закрыть карточку миссии"));
        lastFocused = origin || document.activeElement;
        const country = I.lang === "en" ? countryText(m).replace(/Европа/g, "Europe") : countryText(m);
        const details = m.events.filter(e => e.date || e.detail || e.body);
        const description = String(m.description || "").replace(/<[^>]*>/g, "").replace(/^Launch vehicle:\s*/, "Ракета-носитель: ");
        $("detailContent").innerHTML = `${m.image ? `<img draggable="false" class="detail-image" src="${esc(m.image)}" alt="Изображение аппарата ${esc(m.name)}">` : ""}<p class="detail-kicker">${esc(m.launchYear || "")} / ${esc(targetNames(m))}</p><h2 id="detailName" class="detail-name">${esc(m.name)}</h2>${m.longName && m.longName !== m.name ? `<p class="detail-longname">${esc(m.longName)}</p>` : ""}<dl class="detail-facts"><div><dt>Запуск</dt><dd>${esc(dateText(m.launchDate))}</dd></div><div><dt>Организация</dt><dd>${esc(agencyText(m))}</dd></div>${country ? `<div><dt>Страна</dt><dd>${esc(country)}</dd></div>` : ""}<div><dt>Результат / состояние</dt><dd>${esc(OUTCOMES[m.outcome])}</dd></div></dl><p class="status-note">Состояние по срезу источника с указанными в комплекте поправками. Будущие даты предварительные.</p>${description ? `<p class="detail-description" lang="en">${esc(description)}</p>` : ""}<div class="detail-tags">${m.types.map(t => `<span>${esc(TYPES[t] || t)}</span>`).join("")}</div><h3 class="detail-heading">События миссии</h3>${details.length ? `<ol class="event-list">${details.map(e => `<li><time>${esc(dateText(e.date))}</time><strong>${esc(eventLabel(e))}${eventBody(e) ? " · " + esc(eventBody(e)) : ""}</strong>${e.detail ? `<small>${esc(String(e.detail).replace(/<[^>]*>/g, ""))}</small>` : ""}</li>`).join("")}</ol>` : '<p class="detail-description">Подробные события в базе не указаны.</p>'}`;
        mapClicks?.cancel();
        $("inspector").hidden = false;
        $("detailContent").scrollTop = 0;
        updateInspectorPosition();
        frame.classList.add("has-selection");
        $("mapHint").textContent = m.name;
        if (m.statusDetailRu) {
            const p = document.createElement("p");
            p.className = "detail-description";
            p.textContent = m.statusDetailRu;
            $("detailContent").querySelector(".status-note").after(p);
        }
        if (m.id === "ulysses") {
            const p = document.createElement("p");
            p.className = "detail-description route-explanation";
            p.textContent = tr("После пролёта Юпитера 8 февраля 1992 года Ulysses вышел на полярную орбиту вокруг Солнца. Это гравитационный манёвр, а не орбита вокруг Юпитера. Часть условной солнечной орбиты находится за краями схемы.");
            const a = document.createElement("a");
            a.href = "https://www.esa.int/Science_Exploration/Space_Science/Ulysses_overview";
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.className = "detail-source";
            a.textContent = tr("ESA — почему маршрут идёт через Юпитер") + " ";
            $("detailContent").querySelector(".status-note").after(p, a);
        }
        const correctionLinks = (window.ATLAS_CREDITS?.corrections || []).filter(c => c.missionId === m.id);
        for (const u of new Set(correctionLinks.map(c => c.sourceUrl).filter(Boolean))) {
            const a = document.createElement("a");
            a.href = safeUrl(u);
            a.target = "_blank";
            a.rel = "noopener";
            a.className = "detail-source";
            a.textContent = "Источник проверенной поправки ";
            $("detailContent").append(a);
        }
        $("missionGrid").querySelectorAll(".mission-tile").forEach(el => el.setAttribute("aria-pressed", String(el.dataset.id === id)));
        const source = document.createElement("section");
        source.className = "mission-sources";
        source.innerHTML = '<h3 class="detail-heading">Подробнее о миссии</h3>';
        const record = window.ATLAS_LINKS?.[m.id];
        for (const link of record?.links || []) {
            const a = document.createElement("a");
            a.className = "detail-source";
            a.href = safeUrl(link.url);
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = link.label + " ";
            source.append(a);
        }
        $("detailContent").append(source);
        videos?.mount($("detailContent"), "m:" + id);
        I.localize($("detailContent"));
        hideTooltip();
        highlight(id);
        updateClearControl();
        if (origin?.closest?.(".mission-tile")) $("closeInspector").focus({
            preventScroll: true
        });
    }
    function selectObject(object) {
        mapClicks?.cancel();
        state.selected = null;
        inspectedObject = object.key;
        $("closeInspector").setAttribute("aria-label", tr("Закрыть карточку объекта"));
        lastFocused = document.activeElement;
        const b = bodyById.get(object.bodyId || extraByKey.get(object.key)?.id), image = b && bodyImage(b.id);
        $("detailContent").innerHTML = (image ? '<img draggable="false" class="detail-image" src="' + esc(image) + '" alt="">' : "") + '<p class="detail-kicker">' + esc(object.kind) + '</p><h2 id="detailName" class="detail-name">' + esc(object.name) + "</h2>" + (b && !b.extra ? '<p class="detail-description">Связанные миссии показаны в каталоге под картой.</p>' : "");
        if (b?.id === "earth-trailing") {
            const p = document.createElement("p");
            p.className = "detail-description";
            p.textContent = tr("Spitzer и Kepler обращались вокруг Солнца, постепенно отставая от Земли. Это область гелиоцентрических орбит, а не отдельное небесное тело и не околоземная орбита.");
            $("detailContent").append(p);
        }
        const association = I.lang === "ru" && window.ATLAS_EXTRA_MAP.associations?.[object.key];
        if (association) {
            const p = document.createElement("p");
            p.className = "detail-description";
            p.textContent = association.note;
            $("detailContent").append(p);
        }
        if (b?.extra) {
            const p = document.createElement("p");
            p.className = "detail-description";
            p.textContent = b.note || (b.parent && bodyById.has(b.parent) ? "Объект связан с " + bodyById.get(b.parent).name + ". Расположение на схеме условно." : "Тематическая отметка на схеме. Она не показывает текущее положение или рассчитанную орбиту.");
            $("detailContent").append(p);
            if (b.source) {
                const a = document.createElement("a");
                a.className = "detail-source";
                a.href = b.source;
                a.textContent = (b.sourceLabel || "NASA · об объекте") + " ";
                a.target = "_blank";
                a.rel = "noopener noreferrer";
                $("detailContent").append(a);
            }
        }
        if (object.key.endsWith("-program")) {
            const list = document.createElement("div");
            list.className = "programme-missions";
            for (const m of missions.filter(m => inProgramme(m, object.key.slice(2, -8)))) {
                const button = document.createElement("button");
                button.type = "button";
                button.textContent = m.name;
                button.addEventListener("click", () => selectMission(m.id, button));
                list.append(button);
            }
            $("detailContent").append(list);
        }
        videos?.mount($("detailContent"), object.key);
        $("inspector").hidden = false;
        $("detailContent").scrollTop = 0;
        updateInspectorPosition();
        frame.classList.add("has-selection");
        $("missionGrid").querySelectorAll("[aria-pressed=true]").forEach(tile => tile.setAttribute("aria-pressed", "false"));
        highlight(null);
        updateClearControl();
        hideTooltip();
        renderer?.request();
    }
    function selectVideoTopic(object) {
        const programme = object.key.endsWith("-program") ? object.key.slice(2, -8) : null;
        playback?.explore();
        Object.assign(state, {
            query: programme || "",
            destination: "all",
            agency: "all",
            outcome: "all",
            object: "all"
        });
        $("search").value = state.query;
        $("destination").value = "all";
        $("agency").value = "all";
        $("outcome").value = "all";
        update();
        selectObject({
            ...object,
            bodyId: extraByKey.get(object.key)?.id
        });
    }
    function closeInspector() {
        videos?.clearMedia($("detailContent"));
        inspectedObject = null;
        state.selected = null;
        $("inspector").hidden = true;
        frame.classList.remove("has-selection");
        $("mapHint").textContent = tr("Миссии ниже ↓ · Колесо — масштаб карты");
        $("missionGrid").querySelectorAll("[aria-pressed=true]").forEach(el => el.setAttribute("aria-pressed", "false"));
        highlight(null);
        updateClearControl();
        if (lastFocused?.isConnected && document.activeElement?.closest?.("#inspector")) lastFocused.focus({
            preventScroll: true
        });
        try {
            if (location.hash.startsWith("#mission=") || location.hash.startsWith("#object=")) history.replaceState(null, "", location.pathname + location.search);
            $("languageSwitch").href = I.languageUrl(I.lang === "en" ? "ru" : "en");
        } catch {}
    }
    function hideTooltip() {
        tooltipKey = null;
        $("tooltip").hidden = true;
    }
    function showTooltip(key, title, lines, e) {
        const t = $("tooltip");
        if (tooltipKey !== key) {
            t.innerHTML = "<strong>" + esc(title) + "</strong>" + lines.map(line => "<span>" + esc(line) + "</span>").join("");
            tooltipKey = key;
        }
        t.hidden = false;
        t.style.left = Math.max(10, Math.min(innerWidth - 290, e.clientX + 15)) + "px";
        t.style.top = Math.max(10, Math.min(innerHeight - 110, e.clientY + 15)) + "px";
    }
    function tooltip(id, e) {
        const m = missionById.get(id);
        if (m) showTooltip("mission:" + id, m.name, [ (m.launchYear || "") + " · " + agencyText(m), targetNames(m), ...videos ? [ videos.label("m:" + id) ] : [] ], e);
    }
    function objectTooltip(id, e) {
        const b = bodyById.get(id);
        if (b) showTooltip("body:" + id, b.name, [ bodyType(b) + ((b.kind === "moon" || b.extra) && b.parent && bodyById.get(b.parent) ? " · " + bodyById.get(b.parent).name : ""), ...videos ? [ videos.label(b.key || "b:" + id) ] : [], b.extra ? "Нажмите, чтобы открыть видео" : videos ? "Нажмите, чтобы показать связанные миссии и видео" : "Нажмите, чтобы показать связанные миссии" ], e);
    }
    let cameraDue = 0;
    function applyBox() {
        if (cameraFrame) return;
        cameraFrame = requestAnimationFrame(function paintCamera(now) {
            if (now < cameraDue - .5) {
                cameraFrame = requestAnimationFrame(paintCamera);
                return;
            }
            cameraDue = now + 1e3 / 60 - Math.max(0, now - cameraDue) % (1e3 / 60);
            cameraFrame = 0;
            if (!renderer?.ready) {
                const view = `${box.x} ${box.y} ${box.w} ${box.h}`;
                if (svg.getAttribute("viewBox") !== view) svg.setAttribute("viewBox", view);
            }
            const value = Math.round(2e3 / box.w * 100) + "%";
            if ($("zoomValue").textContent !== value) {
                $("zoomValue").value = value;
                $("zoomValue").textContent = value;
            }
            $("zoomOut").disabled = box.w >= 1999;
            $("zoomIn").disabled = box.w <= 250;
            $("fitMap").classList.toggle("is-zoomed", box.w < 1999);
            updateClearControl();
            renderer?.paint();
        });
    }
    function clampBox() {
        box.x = box.w >= 2e3 ? (2e3 - box.w) / 2 : Math.max(-130, Math.min(2130 - box.w, box.x));
        box.y = box.h >= CHART_HEIGHT ? (CHART_HEIGHT - box.h) / 2 : Math.max(-80, Math.min(CHART_HEIGHT + 80 - box.h, box.y));
    }
    function world(x, y) {
        const rect = frame.getBoundingClientRect();
        return {
            x: box.x + (x - rect.left) * box.w / rect.width,
            y: box.y + (y - rect.top) * box.h / rect.height
        };
    }
    function pointerTarget(e, click = false) {
        const direct = {
            mission: e.target.closest("[data-mission]")?.dataset.mission,
            body: e.target.closest("[data-body]")?.dataset.body
        };
        if (!renderer?.ready) return direct;
        if (e.type === "click" && e.detail === 0 && direct.body) return direct;
        const p = world(e.clientX, e.clientY);
        return renderer.hit(p.x, p.y, click);
    }
    function zoom(factor, x, y) {
        playback?.holdFor("camera");
        mapClicks?.cancel();
        const p = x === undefined ? {
            x: box.x + box.w / 2,
            y: box.y + box.h / 2
        } : world(x, y);
        const nw = Math.max(250, Math.min(2e3, box.w / factor)), ratio = nw / box.w;
        if (nw === box.w) return;
        box.x = p.x - (p.x - box.x) * ratio;
        box.y = p.y - (p.y - box.y) * ratio;
        box.w = nw;
        box.h = nw / cameraAspect;
        clampBox();
        applyBox();
        $("tooltip").hidden = true;
    }
    function fitMap() {
        mapClicks?.cancel();
        Object.assign(box, {
            x: 0,
            y: 0,
            w: 2e3,
            h: 2e3 / cameraAspect
        });
        clampBox();
        applyBox();
    }
    function resizeCamera() {
        const mobile = frame.clientWidth < 640;
        const rect = frame.getBoundingClientRect();
        cameraAspect = rect.width / rect.height || CHART_ASPECT;
        const cy = box.y + box.h / 2;
        box.h = box.w / cameraAspect;
        box.y = cy - box.h / 2;
        if (lastMobile !== mobile) {
            Object.assign(box, {
                x: 0,
                y: 0,
                w: 2e3,
                h: 2e3 / cameraAspect
            });
        }
        lastMobile = mobile;
        clampBox();
        applyBox();
        renderer?.resize();
    }
    let stageLayoutFrame = 0;
    function updateResetPosition() {
        const anchor = matchMedia("(max-width:639px)").matches ? toolbar.querySelector(".atlas-heading") : $("resetSlot"), slot = anchor.getBoundingClientRect(), start = Math.round((slot.top - stage.getBoundingClientRect().top) * 100) / 100, length = isExpanded() ? 44 : Math.max(44, Math.ceil(document.body.getBoundingClientRect().bottom - slot.top));
        for (const [key, value] of [ [ "top", start + "px" ], [ "height", length + "px" ] ]) if (resetTrack.style[key] !== value) resetTrack.style[key] = value;
    }
    function updateInspectorPosition() {
        updateClearControl();
        const top = Math.min(innerHeight - 160, Math.max($("floatingReset").getBoundingClientRect().bottom + 12, toolbar.getBoundingClientRect().bottom + 12)), bottom = isExpanded() ? Math.max(12, innerHeight - stage.querySelector(".chart-timeline").getBoundingClientRect().top + 12) : 12;
        stage.style.setProperty("--inspector-top", Math.round(top) + "px");
        stage.style.setProperty("--inspector-bottom", Math.round(bottom) + "px");
    }
    function updateStageLayout() {
        stageLayoutFrame = 0;
        updateResetPosition();
        if (isExpanded()) {
            const styles = getComputedStyle(stage), gutter = Number.parseFloat(styles.getPropertyValue("--fullscreen-gutter")) || 16, timeline = stage.querySelector(".chart-timeline"), controls = stage.querySelector(".playbackbar"), available = Math.max(1, stage.clientWidth - 2 * gutter), height = Math.max(1, stage.clientHeight - toolbar.offsetHeight - timeline.offsetHeight - controls.offsetHeight), width = T.containSize(available, height, CHART_ASPECT).width;
            if (stage.style.getPropertyValue("--chart-width") !== width + "px") stage.style.setProperty("--chart-width", width + "px");
        } else stage.style.removeProperty("--chart-width");
        stage.style.removeProperty("--chart-right");
        frame.style.removeProperty("--fullscreen-map-width");
        updateInspectorPosition();
    }
    function queueStageLayout() {
        if (!stageLayoutFrame) stageLayoutFrame = requestAnimationFrame(updateStageLayout);
    }
    function resetFilters() {
        mapClicks?.cancel();
        playback?.reset();
        Object.assign(state, {
            query: "",
            destination: "all",
            agency: "all",
            outcome: "all",
            year: CURRENT_YEAR,
            includePlans: false,
            object: "all"
        });
        $("search").value = "";
        $("destination").value = "all";
        $("agency").value = "all";
        $("outcome").value = "all";
        $("year").value = String(CURRENT_YEAR);
        $("includePlans").checked = false;
        closeInspector();
        update();
        playback?.controls();
    }
    function resetAll() {
        state.sort = DEFAULT_SORT;
        $("sort").value = DEFAULT_SORT;
        playback?.setSpeed(DEFAULT_SPEED);
        videos?.setExtras(false);
        resetFilters();
        fitMap();
        savePreferences();
    }
    if (!bodyById.has(state.object) && state.object !== "all") state.object = "all";
    makeBodies();
    makeRoutes();
    agencyOptions();
    const videoSort = $("sort").querySelector("[value=videos]");
    if (I.lang === "ru") videoSort.hidden = false; else videoSort.remove();
    for (const key of [ "destination", "agency", "outcome", "sort" ]) {
        const control = $(key);
        control.value = state[key];
        if (!control.value) state[key] = key === "sort" ? "oldest" : "all";
        control.value = state[key];
    }
    $("search").value = state.query;
    $("year").value = state.year;
    $("includePlans").checked = state.includePlans;
    $("plansLabel").textContent = (I.lang === "en" ? "Include planned" : "Включая планы") + " · " + plannedCount;
    $("navCount").textContent = missions.length;
    $("objectCount").textContent = BODIES.length + geometry.markers.length + " объектов и точек";
    const sourceDate = D.source?.snapshotDate || "2026-10-18";
    $("snapshotLabel").textContent = "Срез: " + dateText(sourceDate);
    $("databaseDates").textContent = `Исходная база: ${dateText(D.source.snapshotDate).replace(/\.$/, "")}. Последнее добавление записей в этот каталог: ${dateText(D.source.catalogueUpdatedDate || "2026-10-21")} (Kepler/K2, Spitzer, LISA Pathfinder). Ссылки и отдельные поправки проверены ${dateText(D.source.correctionsVerifiedDate).replace(/\.$/, "")}. Это дата среза, а не полная проверка всех текущих состояний миссий.`;
    $("sourceCredit").textContent = `База: ${D.source?.name || "Space Exploration History, Olaf Frohn"}, версия ${D.source?.version || "1.6.41"}. Срез ${dateText(sourceDate)}; отдельные найденные ошибки исправлены по NASA и ESA. Полный журнал исправлений и атрибуции находится в комплекте атласа.`;
    const credits = window.ATLAS_CREDITS;
    if (credits) {
        const details = document.createElement("details");
        details.className = "credit-details";
        const summary = document.createElement("summary");
        summary.textContent = `Проверенные поправки и лицензии (${credits.corrections.length})`;
        details.append(summary);
        const ul = document.createElement("ul");
        ul.className = "source-list";
        for (const c of credits.corrections) {
            const li = document.createElement("li"), a = document.createElement("a");
            a.href = safeUrl(c.sourceUrl);
            a.target = "_blank";
            a.rel = "noopener";
            a.textContent = (missionById.get(c.missionId)?.name || c.missionId) + " · первоисточник";
            li.append(a);
            ul.append(li);
        }
        details.append(ul);
        for (const [name, content, label] of [ [ "corrections.json", JSON.stringify(credits.corrections, null, 2), "Скачать журнал поправок" ], [ "asset-provenance.json", JSON.stringify(credits.provenance, null, 2), "Скачать атрибуцию изображений" ], [ "LICENSE.ofrohn.txt", credits.license, "Скачать лицензию источника" ] ]) {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(new Blob([ content ], {
                type: name.endsWith(".json") ? "application/json" : "text/plain;charset=utf-8"
            }));
            a.download = name;
            a.textContent = label;
            a.className = "credit-download";
            details.append(a);
        }
        $("sourceCredit").after(details);
    }
    document.addEventListener("pointerdown", () => document.documentElement.classList.add("pointer-input"), {
        capture: true,
        passive: true
    });
    document.addEventListener("keydown", e => {
        if (![ "Shift", "Control", "Alt", "Meta" ].includes(e.key)) document.documentElement.classList.remove("pointer-input");
    }, true);
    $("search").addEventListener("input", e => {
        playback?.explore();
        state.query = e.target.value.trim().toLowerCase();
        update();
    });
    for (const id of [ "destination", "agency", "outcome", "sort" ]) $(id).addEventListener("change", e => {
        playback?.explore();
        state[id] = e.target.value;
        if (id === "destination") state.object = "all";
        if (id === "outcome" && state.outcome === "planned") {
            state.includePlans = true;
            $("includePlans").checked = true;
            state.year = PLAN_YEAR;
            $("year").value = PLAN_YEAR;
        }
        update();
    });
    $("clearMap").addEventListener("click", resetAll);
    $("floatingReset").addEventListener("click", resetAll);
    $("missionGrid").addEventListener("error", e => {
        if (e.target.tagName === "IMG") e.target.replaceWith(Object.assign(document.createElement("span"), {
            className: "mission-placeholder",
            textContent: "Нет изображения"
        }));
    }, true);
    $("resetFilters").addEventListener("click", resetAll);
    $("emptyReset").addEventListener("click", resetAll);
    $("missionGrid").addEventListener("click", e => {
        const el = e.target.closest("[data-id]");
        if (el) selectMission(el.dataset.id, el);
    });
    $("missionGrid").addEventListener("pointerover", e => {
        const el = e.target.closest("[data-id]");
        if (el) highlight(el.dataset.id);
    });
    $("missionGrid").addEventListener("pointerleave", () => highlight(state.selected));
    $("missionGrid").addEventListener("focusin", e => {
        const el = e.target.closest("[data-id]");
        if (el) highlight(el.dataset.id);
    });
    $("missionGrid").addEventListener("focusout", () => highlight(state.selected));
    $("closeInspector").addEventListener("click", closeInspector);
    $("zoomIn").addEventListener("click", () => zoom(T.zoomStep(box.w, 1)));
    $("zoomOut").addEventListener("click", () => zoom(T.zoomStep(box.w, -1)));
    $("fitMap").addEventListener("click", fitMap);
    function isExpanded() {
        return document.fullscreenElement === stage || stage.classList.contains("is-expanded");
    }
    function syncFullscreen() {
        const active = isExpanded(), button = $("fullscreenButton"), label = tr(active ? "Выйти из полноэкранного режима" : "Развернуть карту");
        button.setAttribute("aria-pressed", String(active));
        button.setAttribute("aria-label", label);
        button.title = label;
        stage.dataset.fullscreenMode = document.fullscreenElement === stage ? "native" : stage.classList.contains("is-expanded") ? "expanded" : "none";
        queueStageLayout();
    }
    function setExpanded(active) {
        stage.classList.toggle("is-expanded", active);
        document.body.classList.toggle("atlas-expanded", active);
        syncFullscreen();
    }
    $("fullscreenButton").addEventListener("click", async () => {
        mapClicks?.cancel();
        if (document.fullscreenElement === stage) {
            await document.exitFullscreen();
            return;
        }
        if (stage.classList.contains("is-expanded")) {
            setExpanded(false);
            return;
        }
        try {
            await stage.requestFullscreen();
            if (document.fullscreenElement !== stage) setExpanded(true);
        } catch {
            setExpanded(true);
        }
        syncFullscreen();
    });
    document.addEventListener("fullscreenchange", () => {
        mapClicks?.cancel();
        syncFullscreen();
    });
    syncFullscreen();
    new ResizeObserver(queueStageLayout).observe(toolbar);
    new ResizeObserver(queueStageLayout).observe(mapLayout);
    new ResizeObserver(queueStageLayout).observe(stage.querySelector(".chart-timeline"));
    new ResizeObserver(queueStageLayout).observe(stage.querySelector(".playbackbar"));
    new ResizeObserver(queueStageLayout).observe(document.body);
    addEventListener("scroll", () => {
        playback?.holdFor("scroll");
        queueStageLayout();
        positionMapHelp();
    }, {
        passive: true,
        capture: true
    });
    addEventListener("resize", () => {
        queueStageLayout();
        positionMapHelp();
    }, {
        passive: true
    });
    stage.addEventListener("pointerdown", e => {
        if (!svg.contains(e.target)) mapClicks?.cancel();
    });
    mapClicks = T.createMapClicks({
        activate: activateMapTarget,
        zoom: (x, y) => zoom(1.25, x, y)
    });
    const pointers = new Map;
    let drag = null, pinch = null, pointerClickHandled = false, panFrame = 0, pendingPan = null, hoverFrame = 0, pendingHover = null;
    function flushPan() {
        panFrame = 0;
        if (pendingPan) {
            box.x = pendingPan.x;
            box.y = pendingPan.y;
            pendingPan = null;
            clampBox();
            applyBox();
        }
    }
    function queueHover(e) {
        pendingHover = {
            ...pointerTarget(e),
            clientX: e.clientX,
            clientY: e.clientY
        };
        if (!hoverFrame) hoverFrame = requestAnimationFrame(() => {
            hoverFrame = 0;
            const h = pendingHover;
            if (!h) return;
            hoveredBody = h.body || null;
            renderer?.request();
            if (h.body) {
                highlight(state.selected);
                objectTooltip(h.body, h);
            } else if (h.mission) {
                highlight(h.mission);
                tooltip(h.mission, h);
            } else {
                hideTooltip();
                highlight(state.selected);
            }
        });
    }
    function filterBody(id) {
        const b = bodyById.get(id);
        if (b?.extra) {
            selectVideoTopic({
                ...videos?.entities?.get(b.key),
                key: b.key,
                name: b.name,
                kind: b.kind
            });
            return;
        }
        playback?.explore();
        if (geometry.markers.some(b => b.id === id) || [ "l1", "l2" ].includes(id)) {
            state.object = state.object === id ? "all" : id;
            state.destination = "all";
        } else {
            state.object = "all";
            state.destination = state.destination === id ? "all" : id;
        }
        $("destination").value = state.destination;
        update();
        if (videos) selectObject({
            key: "b:" + id,
            name: b?.name || id,
            kind: bodyType(b),
            bodyId: id
        });
    }
    function activateMapTarget(target) {
        hideTooltip();
        if (target.mission) selectMission(target.mission, frame); else if (target.body) filterBody(target.body); else resetFilters();
    }
    svg.addEventListener("pointerdown", e => {
        if (e.button !== 0) return;
        playback?.hold("gesture");
        mapClicks.cancel();
        if (e.pointerType === "mouse") e.preventDefault();
        pointerClickHandled = false;
        pointers.set(e.pointerId, {
            x: e.clientX,
            y: e.clientY
        });
        svg.setPointerCapture(e.pointerId);
        hideTooltip();
        pendingHover = null;
        const rect = frame.getBoundingClientRect(), ctm = {
            a: rect.width / box.w,
            d: rect.height / box.h
        }, target = pointerTarget(e, true);
        if (pointers.size === 1) drag = {
            x: e.clientX,
            y: e.clientY,
            bx: box.x,
            by: box.y,
            scaleX: ctm.a,
            scaleY: ctm.d,
            moved: false,
            ...target
        };
        if (pointers.size === 2) {
            const a = [ ...pointers.values() ];
            pinch = {
                distance: Math.hypot(a[1].x - a[0].x, a[1].y - a[0].y),
                width: box.w,
                anchor: world((a[0].x + a[1].x) / 2, (a[0].y + a[1].y) / 2),
                x: box.x,
                y: box.y
            };
            if (drag) drag.moved = true;
        }
    });
    svg.addEventListener("pointermove", e => {
        if (pointers.has(e.pointerId)) {
            pointers.set(e.pointerId, {
                x: e.clientX,
                y: e.clientY
            });
            if (pointers.size === 2 && pinch) {
                Object.assign(box, T.pinchBox(pinch, [ ...pointers.values() ], frame.getBoundingClientRect(), cameraAspect));
                clampBox();
                applyBox();
                return;
            }
            if (drag && pointers.size === 1) {
                const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
                if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
                if (drag.moved) {
                    frame.classList.add("is-dragging");
                    pendingPan = {
                        x: drag.bx - dx / drag.scaleX,
                        y: drag.by - dy / drag.scaleY
                    };
                    flushPan();
                }
                return;
            }
        }
        if (e.pointerType !== "touch") queueHover(e);
    });
    function endPointer(e) {
        playback?.holdFor("camera");
        const wasPinch = Boolean(pinch);
        pointerClickHandled = pointerClickHandled || Boolean(drag) || wasPinch;
        if (panFrame) {
            cancelAnimationFrame(panFrame);
            flushPan();
        }
        pointers.delete(e.pointerId);
        if (!pointers.size) playback?.release("gesture");
        if (!wasPinch && drag && !drag.moved) mapClicks.tap(drag);
        drag = null;
        pinch = null;
        frame.classList.remove("is-dragging");
    }
    svg.addEventListener("click", e => {
        if (pointerClickHandled) {
            pointerClickHandled = false;
            return;
        }
        mapClicks.tap(pointerTarget(e, true));
    });
    svg.addEventListener("dblclick", e => {
        const target = pointerTarget(e, true);
        if (!target.body && !target.mission) {
            e.preventDefault();
            mapClicks.double(target, e);
        }
    });
    svg.addEventListener("dragstart", e => e.preventDefault());
    svg.addEventListener("pointerup", endPointer);
    svg.addEventListener("pointercancel", () => {
        playback?.release("gesture");
        mapClicks.cancel();
        if (panFrame) cancelAnimationFrame(panFrame);
        panFrame = 0;
        pendingPan = null;
        pointers.clear();
        drag = null;
        pinch = null;
        pointerClickHandled = true;
        frame.classList.remove("is-dragging");
    });
    svg.addEventListener("pointerleave", () => {
        if (!pointers.size) {
            pendingHover = null;
            hoveredBody = null;
            hideTooltip();
            highlight(state.selected);
            renderer?.request();
        }
    });
    svg.addEventListener("focusin", e => {
        const b = e.target.closest("[data-body]");
        if (b) {
            const rect = (b.querySelector(".minor-hit") || b).getBoundingClientRect();
            objectTooltip(b.dataset.body, {
                clientX: rect.x + rect.width / 2,
                clientY: rect.y + rect.height / 2
            });
        }
    });
    svg.addEventListener("focusout", hideTooltip);
    svg.addEventListener("wheel", e => {
        if (!e.ctrlKey && !e.metaKey && (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))) {
            if (box.w < 1999) {
                e.preventDefault();
                playback?.holdFor("camera");
                const rect = frame.getBoundingClientRect();
                box.x += (e.deltaX || e.deltaY) * box.w / rect.width;
                box.y += e.deltaX ? e.deltaY * box.h / rect.height : 0;
                clampBox();
                applyBox();
            }
            return;
        }
        if (!e.deltaY) return;
        mapClicks?.cancel();
        if (e.deltaY > 0 && box.w >= 1999.999 && !e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        zoom(T.wheelFactor(e.deltaY, e.deltaMode), e.clientX, e.clientY);
    }, {
        passive: false
    });
    svg.addEventListener("keydown", e => {
        const b = e.target.closest("[data-body]");
        if (b && [ "Enter", " " ].includes(e.key)) {
            e.preventDefault();
            filterBody(b.dataset.body);
        }
    });
    frame.addEventListener("keydown", e => {
        if (e.key === "+" || e.key === "=") {
            e.preventDefault();
            zoom(T.zoomStep(box.w, 1));
        } else if (e.key === "-") {
            e.preventDefault();
            zoom(T.zoomStep(box.w, -1));
        } else if (e.key === "0") {
            e.preventDefault();
            fitMap();
        } else if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            playback?.holdFor("camera");
            const n = box.w * .05;
            if (e.key === "ArrowLeft") box.x -= n;
            if (e.key === "ArrowRight") box.x += n;
            if (e.key === "ArrowUp") box.y -= n;
            if (e.key === "ArrowDown") box.y += n;
            clampBox();
            applyBox();
        }
    });
    function positionMapHelp() {
        const popup = $("mapHelpPopup");
        if (!popup.matches(":popover-open")) return;
        const button = $("mapHelp").getBoundingClientRect(), rect = popup.getBoundingClientRect(), left = Math.max(12, Math.min(innerWidth - rect.width - 12, button.right - rect.width)), below = button.bottom + 8, top = Math.max(12, Math.min(innerHeight - rect.height - 12, below >= 12 && below + rect.height <= innerHeight - 12 ? below : button.top - rect.height - 8));
        popup.style.setProperty("--help-left", Math.round(left) + "px");
        popup.style.setProperty("--help-top", Math.round(top) + "px");
    }
    $("mapHelpPopup").addEventListener("toggle", e => {
        $("mapHelp").setAttribute("aria-expanded", String(e.newState === "open"));
        if (e.newState === "open") {
            mapClicks?.cancel();
            hideTooltip();
            positionMapHelp();
        }
    });
    $("closeMapHelp").addEventListener("click", () => $("mapHelpPopup").hidePopover());
    let captureNoticeTimer;
    $("mapCapture").addEventListener("click", async () => {
        const button = $("mapCapture"), notice = $("mapCaptureNotice");
        mapClicks?.cancel();
        hideTooltip();
        if ($("mapHelpPopup").matches(":popover-open")) $("mapHelpPopup").hidePopover();
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
        button.title = tr("Сохранение PNG…");
        notice.hidden = true;
        clearTimeout(captureNoticeTimer);
        playback?.hold("export", false);
        try {
            await (renderer?.promise);
            playback?.controls();
            const blob = await renderer.exportPNG(stage.querySelector(".chart-timeline")), url = URL.createObjectURL(blob), link = document.createElement("a");
            const clock = playback.getClock(), date = clock.presentation === "history" ? new Date(clock.time).toISOString().slice(0, 10) : $("yearValue").textContent.replace(/[^\d.]/g, "");
            link.href = url;
            link.download = `scitopus-cosmic-atlas-${clock.presentation}-${date}-${Math.round(2e5 / box.w)}pct.png`;
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 6e4);
            notice.textContent = tr("PNG сохранён");
        } catch (error) {
            notice.textContent = tr("Не удалось сохранить PNG. Повторите попытку.");
            console.warn("Atlas PNG export", error.message);
        } finally {
            playback?.release("export");
            button.disabled = false;
            button.removeAttribute("aria-busy");
            button.title = tr("Сохранить PNG");
            notice.hidden = false;
            captureNoticeTimer = setTimeout(() => {
                notice.hidden = true;
            }, 4e3);
        }
    });
    let mapHelpDismissed = false;
    function dismissMapHelp(e) {
        if (e.type === "pointerdown") mapHelpDismissed = false;
        const popup = $("mapHelpPopup");
        if (e.type === "click" && mapHelpDismissed) {
            mapHelpDismissed = false;
            e.preventDefault();
            e.stopPropagation();
            return;
        }
        if (popup.matches(":popover-open") && !popup.contains(e.target) && !$("mapHelp").contains(e.target) && !$("mapCapture").contains(e.target)) {
            popup.hidePopover();
            mapHelpDismissed = e.type === "pointerdown";
            e.preventDefault();
            e.stopPropagation();
        }
    }
    document.addEventListener("pointerdown", dismissMapHelp, {
        capture: true
    });
    document.addEventListener("click", dismissMapHelp, {
        capture: true
    });
    function showAbout() {
        $("aboutDialog").showModal();
    }
    $("aboutButton").addEventListener("click", showAbout);
    $("closeAbout").addEventListener("click", () => $("aboutDialog").close());
    $("aboutDialog").addEventListener("click", e => {
        if (e.target === $("aboutDialog")) {
            const b = $("aboutDialog").getBoundingClientRect();
            if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) $("aboutDialog").close();
        }
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && $("mapHelpPopup").matches(":popover-open")) {
            e.preventDefault();
            $("mapHelpPopup").hidePopover();
            $("mapHelp").focus({
                preventScroll: true
            });
            return;
        }
        if ($("videoDialog")?.open) return;
        if (e.key === "Escape") {
            if (stage.classList.contains("is-expanded")) {
                e.preventDefault();
                setExpanded(false);
                return;
            }
            mapClicks?.cancel();
            if (!$("aboutDialog").open) closeInspector();
            $("tooltip").hidden = true;
        }
        if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
            e.preventDefault();
            $("search").focus();
        }
    });
    if (window.AtlasVideos) videos = new window.AtlasVideos({
        onSelect: selectVideoTopic,
        onMapToggle(checked) {
            state.showExtras = checked;
            frame.classList.toggle("show-extra-map", checked);
            $("objectCount").textContent = BODIES.length + geometry.markers.length + (checked ? EXTRA.length : 0) + " объектов и точек";
            renderer?.request();
            updateClearControl();
        },
        onReady() {
            tileCache.forEach((tile, id) => videos.decorateTile(tile, "m:" + id));
            if (state.query || state.sort === "videos") update();
            hideTooltip();
            const host = $("detailContent").querySelector(".detail-videos");
            if (state.selected && !host) videos.mount($("detailContent"), "m:" + state.selected);
        }
    });
    update();
    resizeCamera();
    queueStageLayout();
    new ResizeObserver(resizeCamera).observe(frame);
    I.localize(document.body);
    renderer = new window.AtlasCanvas({
        svg: svg,
        frameElement: frame,
        drawn: drawn,
        bodies: [ ...BODIES, ...geometry.markers, ...EXTRA ],
        missionById: missionById,
        timing: T,
        now: NOW,
        getBox: () => box,
        getState: () => state,
        getVisible: () => visible,
        getClock: () => playback?.getClock() || {
            mode: "history",
            time: NOW,
            full: true
        },
        getHighlight: () => {
            const topic = I.lang === "ru" && window.ATLAS_EXTRA_MAP.associations?.[inspectedObject];
            return {
                id: highlightedId,
                body: hoveredBody || extraByKey.get(inspectedObject)?.id || topic?.body,
                topic: topic
            };
        }
    });
    playback = new window.AtlasPlayback({
        $: $,
        frameElement: frame,
        state: state,
        missions: missions,
        missionById: missionById,
        now: NOW,
        getVisible: () => visible,
        getRenderer: () => renderer,
        update: update,
        persist: savePreferences,
        onChange: updateClearControl,
        onComplete() {
            videos?.setExtras(false);
            resetFilters();
            fitMap();
        }
    });
    renderer.promise.then(ready => {
        if (ready) playback.start();
    });
    window.ATLAS_APP = {
        getState: () => ({
            ...state,
            visible: visible.length,
            total: missions.length,
            zoom: 2e3 / box.w,
            playback: playback?.getClock(),
            renderer: renderer?.ready ? "canvas" : "svg"
        }),
        missionById: missionById
    };
})();