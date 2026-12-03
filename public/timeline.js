(() => {
    "use strict";
    const DAY = 864e5, YEAR = 365.2425 * DAY;
    const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
    function dateValue(raw, launch) {
        const text = String(raw || "").trim(), relative = text.match(/^l\+([\d.]+)\s*(d|dy|h|hr|mo|mon|y|yr)$/i);
        if (relative && Number.isFinite(launch)) {
            const unit = {
                d: DAY,
                dy: DAY,
                h: DAY / 24,
                hr: DAY / 24,
                mo: YEAR / 12,
                mon: YEAR / 12,
                y: YEAR,
                yr: YEAR
            }[relative[2].toLowerCase()];
            return {
                time: launch + Number(relative[1]) * unit,
                precision: "relative",
                raw: text
            };
        }
        const m = text.match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?(?:T.*)?$/);
        if (!m) return null;
        const y = +m[1], month = m[2] ? +m[2] : 1, day = m[3] ? +m[3] : 1;
        if (month < 1 || month > 12 || day < 1 || day > 31) return null;
        let time = Date.UTC(y, month - 1, day);
        const d = new Date(time);
        if (d.getUTCFullYear() !== y || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null;
        if (text.includes("T") && /(?:Z|[+-]\d\d:\d\d)$/.test(text)) {
            const precise = Date.parse(text);
            if (Number.isFinite(precise)) return {
                time: precise,
                precision: "time",
                raw: text
            };
        }
        return {
            time: time,
            precision: m[3] ? "day" : m[2] ? "month" : "year",
            raw: text
        };
    }
    function flatten(segment) {
        const points = [], push = (x, y, move = false) => points.push({
            x: x,
            y: y,
            move: move
        });
        if (segment.ellipse) {
            const e = segment.ellipse, n = Math.max(8, Math.ceil(Math.abs(e.sweep) * Math.PI / 180 * Math.sqrt(Math.max(e.rx, e.ry) / .4)));
            for (let i = 0; i <= n; i++) {
                const a = (e.start + e.sweep * i / n) * Math.PI / 180;
                push(e.cx + e.rx * Math.cos(a), e.cy + e.ry * Math.sin(a), i === 0);
            }
            return points;
        }
        const tokens = segment.d.match(/[A-Za-z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) || [];
        let i = 0, x = 0, y = 0, sx = 0, sy = 0;
        const number = () => Number(tokens[i++]);
        const distance = (p, a, b) => {
            const dx = b.x - a.x, dy = b.y - a.y;
            return Math.abs(dy * p.x - dx * p.y + b.x * a.y - b.y * a.x) / (Math.hypot(dx, dy) || 1);
        };
        function cubic(a, b, c, d, depth = 0) {
            if (depth >= 14 || Math.max(distance(b, a, d), distance(c, a, d)) < .025) {
                push(d.x, d.y);
                return;
            }
            const mid = (p, q) => ({
                x: (p.x + q.x) / 2,
                y: (p.y + q.y) / 2
            }), ab = mid(a, b), bc = mid(b, c), cd = mid(c, d), abc = mid(ab, bc), bcd = mid(bc, cd), m = mid(abc, bcd);
            cubic(a, ab, abc, m, depth + 1);
            cubic(m, bcd, cd, d, depth + 1);
        }
        while (i < tokens.length) {
            const cmd = tokens[i++];
            if (cmd === "M") {
                x = number();
                y = number();
                sx = x;
                sy = y;
                push(x, y, true);
            } else if (cmd === "L") {
                x = number();
                y = number();
                push(x, y);
            } else if (cmd === "C") {
                const a = {
                    x: x,
                    y: y
                }, b = {
                    x: number(),
                    y: number()
                }, c = {
                    x: number(),
                    y: number()
                }, d = {
                    x: number(),
                    y: number()
                };
                cubic(a, b, c, d);
                x = d.x;
                y = d.y;
            } else if (cmd === "Q") {
                const a = {
                    x: x,
                    y: y
                }, q = {
                    x: number(),
                    y: number()
                }, d = {
                    x: number(),
                    y: number()
                };
                cubic(a, {
                    x: a.x + 2 * (q.x - a.x) / 3,
                    y: a.y + 2 * (q.y - a.y) / 3
                }, {
                    x: d.x + 2 * (q.x - d.x) / 3,
                    y: d.y + 2 * (q.y - d.y) / 3
                }, d);
                x = d.x;
                y = d.y;
            } else if (cmd === "Z") {
                x = sx;
                y = sy;
                push(x, y);
            } else throw Error("Unsupported route command " + cmd);
        }
        return points;
    }
    function append(metric, points) {
        for (const p of points) {
            const previous = metric.points.at(-1);
            if (previous && !p.move) metric.length += Math.hypot(p.x - previous.x, p.y - previous.y);
            metric.points.push({
                ...p,
                length: metric.length
            });
        }
    }
    function pointAt(metric, length) {
        const p = metric.points;
        if (!p.length) return {
            x: 0,
            y: 0
        };
        length = clamp(length, 0, metric.length);
        let lo = 0, hi = p.length - 1;
        while (lo < hi) {
            const mid = lo + hi >> 1;
            if (p[mid].length < length) lo = mid + 1; else hi = mid;
        }
        const b = p[lo], a = p[Math.max(0, lo - 1)];
        if (b.move || b.length === a.length) return {
            x: b.x,
            y: b.y
        };
        const t = (length - a.length) / (b.length - a.length);
        return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t
        };
    }
    function createTrack(m, route, now = Date.now()) {
        const launch = dateValue(m.launchDateTime) || dateValue(m.launchDate) || dateValue(m.launchYear), metric = {
            points: [],
            length: 0
        }, anchors = [], secondary = [], cues = [ {
            kind: "launch",
            body: "earth",
            length: 0
        } ];
        let terminalBody = "earth";
        if (!launch) return {
            id: m.id,
            timed: false,
            metric: metric,
            anchors: anchors,
            secondary: secondary
        };
        anchors.push({
            time: launch.time,
            length: 0,
            body: "earth",
            precision: launch.precision
        });
        const endSource = dateValue(m.endDate, launch.time);
        const omitted = new Set([ "departure", "science-orbit", "satellite-tour", "huygens-descent", "atmospheric-probe", "component-flyby" ]);
        function anchor(date, body) {
            if (!date) return;
            let time = Math.max(launch.time, date.time, anchors.at(-1).time);
            if (time === launch.time && anchors.length === 1 && metric.length > 0) {
                time = Date.UTC(new Date(launch.time).getUTCFullYear(), new Date(launch.time).getUTCMonth(), new Date(launch.time).getUTCDate() + 1) - 1;
            }
            if (time === anchors.at(-1).time) {
                anchors.at(-1).length = metric.length;
                anchors.at(-1).body = body;
            } else anchors.push({
                time: time,
                length: metric.length,
                body: body,
                precision: date.precision
            });
        }
        for (let i = 0; i < route.segments.length; i++) {
            const s = route.segments[i], date = dateValue(s.eventDate, launch.time);
            if (s.guide || omitted.has(s.kind)) {
                const start = dateValue(s.startDate, launch.time), end = dateValue(s.endDate, launch.time), part = {
                    ...s,
                    time: s.guide && s.eventDate && !date && !start ? Infinity : start?.time ?? date?.time ?? launch.time
                };
                if (start && end && end.time > start.time) {
                    part.endTime = end.time;
                    part.metric = {
                        points: [],
                        length: 0
                    };
                    append(part.metric, flatten(s));
                }
                secondary.push(part);
                continue;
            }
            if (s.kind === "surface-arrival" && !s.primary && route.segments.slice(i + 1).some(next => next.kind === "transfer")) {
                secondary.push({
                    ...s,
                    time: date?.time ?? launch.time
                });
                continue;
            }
            if (s.kind === "surface-ascent" && s.startDate) anchor(dateValue(s.startDate, launch.time), s.body);
            if (s.kind === "transfer" && metric.length > 0) cues.push({
                kind: "launch",
                body: s.from,
                length: metric.length
            });
            append(metric, flatten(s).map(p => ({
                ...p,
                future: Boolean(s.future),
                segment: i
            })));
            if (s.ellipse && Math.abs(s.ellipse.sweep) >= 359.99) cues.push({
                kind: "orbit",
                body: s.body,
                length: metric.length
            });
            terminalBody = s.to || s.body || terminalBody;
            if ([ "transfer", "flyby", "failure", "surface-arrival" ].includes(s.kind)) anchor(date, s.to || s.body);
        }
        if (!metric.points.length) {
            const p = route.points[0] || {
                x: 595,
                y: 366
            };
            append(metric, [ {
                ...p,
                move: true
            } ]);
        }
        const last = anchors.at(-1), ongoing = m.outcome === "ongoing", endTime = Math.max(last.time, endSource?.time ?? (ongoing ? now : last.time));
        const undatedStages = anchors.length === 1 && endTime === launch.time && !endSource && metric.length > 0;
        if (metric.length > last.length) {
            if (endTime > last.time) anchors.push({
                time: endTime,
                length: metric.length,
                body: terminalBody,
                precision: endSource?.precision || "stage"
            }); else if (!undatedStages) last.length = metric.length;
        }
        const slopes = anchors.slice(1).map((a, i) => (a.length - anchors[i].length) / (a.time - anchors[i].time));
        anchors.forEach((a, i) => {
            if (!slopes.length) {
                a.slope = 0;
                return;
            }
            if (i === 0) {
                a.slope = slopes[0];
                return;
            }
            if (i === anchors.length - 1) {
                a.slope = 0;
                return;
            }
            const before = slopes[i - 1], after = slopes[i], h0 = a.time - anchors[i - 1].time, h1 = anchors[i + 1].time - a.time;
            if (before <= 0 || after <= 0) a.slope = 0; else {
                const w0 = 2 * h1 + h0, w1 = h1 + 2 * h0;
                a.slope = (w0 + w1) / (w0 / before + w1 / after);
            }
        });
        const track = {
            id: m.id,
            timed: true,
            launch: launch.time,
            endTime: endTime,
            ongoing: ongoing,
            undatedStages: undatedStages,
            approximate: launch.precision !== "day" || anchors.some(a => a.precision !== "day"),
            metric: metric,
            anchors: anchors,
            secondary: secondary
        };
        track.cues = endTime > launch.time && anchors[0].length === 0 ? cues.map(c => ({
            ...c,
            time: timeAtLength(track, c.length),
            point: pointAt(metric, c.length)
        })) : [];
        return track;
    }
    function lengthAt(track, when) {
        const a = track.anchors;
        for (let i = 1; i < a.length; i++) if (when < a[i].time) {
            const left = a[i - 1], right = a[i], h = right.time - left.time, f = clamp((when - left.time) / (h || 1), 0, 1), f2 = f * f, f3 = f2 * f;
            return clamp((2 * f3 - 3 * f2 + 1) * left.length + (f3 - 2 * f2 + f) * h * left.slope + (-2 * f3 + 3 * f2) * right.length + (f3 - f2) * h * right.slope, left.length, right.length);
        }
        return a.at(-1).length;
    }
    function timeAtLength(track, length) {
        if (length <= 0) return track.launch;
        let lo = track.launch, hi = track.endTime;
        for (let i = 0; i < 48 && hi - lo > .01; i++) {
            const mid = (lo + hi) / 2;
            if (lengthAt(track, mid) < length) lo = mid; else hi = mid;
        }
        return hi;
    }
    function position(track, time, mode = "history") {
        if (!track.timed) return {
            visible: true,
            untimed: true,
            fraction: 1,
            length: track.metric.length,
            complete: true
        };
        const when = mode === "together" ? track.launch + time : time;
        if (when < track.launch) return {
            visible: false,
            fraction: 0,
            length: 0,
            complete: false
        };
        const length = lengthAt(track, when);
        return {
            visible: true,
            when: when,
            length: length,
            fraction: track.metric.length ? length / track.metric.length : 1,
            point: pointAt(track.metric, length),
            complete: when >= track.endTime && !track.undatedStages
        };
    }
    function bounds(missions, now = Date.now()) {
        const currentYear = new Date(now).getUTCFullYear(), planYear = Math.max(currentYear, ...missions.map(m => Number(m.launchYear) || 0));
        return {
            minYear: Math.min(1958, ...missions.map(m => Number(m.launchYear) || 9999)),
            currentYear: currentYear,
            planYear: planYear,
            now: now
        };
    }
    function secondaryPosition(segment, when) {
        const fraction = when < segment.time ? 0 : segment.endTime ? clamp((when - segment.time) / (segment.endTime - segment.time), 0, 1) : 1;
        return {
            visible: fraction > 0,
            fraction: fraction,
            length: (segment.metric?.length || 0) * fraction
        };
    }
    function wheelFactor(delta, mode = 0) {
        const pixels = delta * (mode === 1 ? 16 : mode === 2 ? 700 : 1);
        return Math.exp(clamp(-pixels * .0045, -Math.log(1.18), Math.log(1.18)));
    }
    function zoomStep(width, direction) {
        const percent = 2e5 / width, target = direction > 0 ? (Math.floor((percent + 1e-6) / 20) + 1) * 20 : (Math.ceil((percent - 1e-6) / 20) - 1) * 20;
        return clamp(target, 100, 800) / percent;
    }
    function pinchBox(start, points, rect, aspect) {
        const mid = {
            x: (points[0].x + points[1].x) / 2,
            y: (points[0].y + points[1].y) / 2
        }, distance = Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y), w = clamp(start.width / (Math.max(1, distance) / Math.max(1, start.distance)), 250, 2e3), h = w / aspect;
        return {
            x: start.anchor.x - (mid.x - rect.left) / rect.width * w,
            y: start.anchor.y - (mid.y - rect.top) / rect.height * h,
            w: w,
            h: h
        };
    }
    function containSize(width, height, aspect = 2) {
        const w = Math.max(0, Math.min(width, height * aspect));
        return {
            width: w,
            height: w / aspect
        };
    }
    function createMapClicks({activate: activate, zoom: zoom, delay: delay = 500, schedule: schedule = (fn, ms) => setTimeout(fn, ms), cancel: cancel = id => clearTimeout(id)}) {
        let pending = null;
        function discard() {
            if (pending !== null) {
                cancel(pending);
                pending = null;
            }
        }
        return {
            cancel: discard,
            tap(target) {
                discard();
                if (target.body || target.mission) {
                    activate(target);
                    return;
                }
                pending = schedule(() => {
                    pending = null;
                    activate(target);
                }, delay);
            },
            double(target, event) {
                discard();
                if (!target.body && !target.mission) zoom(event.clientX, event.clientY);
            }
        };
    }
    window.ATLAS_TIMELINE = {
        DAY: DAY,
        YEAR: YEAR,
        dateValue: dateValue,
        flatten: flatten,
        append: append,
        pointAt: pointAt,
        createTrack: createTrack,
        lengthAt: lengthAt,
        timeAtLength: timeAtLength,
        position: position,
        secondaryPosition: secondaryPosition,
        bounds: bounds,
        wheelFactor: wheelFactor,
        zoomStep: zoomStep,
        pinchBox: pinchBox,
        containSize: containSize,
        createMapClicks: createMapClicks
    };
})();