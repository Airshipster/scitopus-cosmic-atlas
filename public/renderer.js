(() => {
    "use strict";
    class AtlasCanvas {
        constructor(options) {
            Object.assign(this, options);
            this.ready = false;
            this.frame = 0;
            this.frames = 0;
            this.drawMs = 0;
            this.cacheKey = "";
            this.grid = new Map;
            this.items = [];
            this.labelHits = [];
            this.assets = new Map;
            this.canvas = document.createElement("canvas");
            this.canvas.id = "atlasCanvas";
            this.canvas.setAttribute("aria-hidden", "true");
            this.ctx = this.canvas.getContext("2d");
            this.probe = document.createElement("canvas").getContext("2d");
            if (!this.ctx || !this.probe) {
                this.promise = Promise.resolve(false);
                return;
            }
            this.background = document.createElement("canvas");
            this.foreground = document.createElement("canvas");
            this.dots = document.createElement("canvas");
            for (const [canvas, id] of [ [ this.background, "atlasBackground" ], [ this.foreground, "atlasForeground" ], [ this.dots, "atlasDots" ] ]) {
                canvas.id = id;
                canvas.setAttribute("aria-hidden", "true");
            }
            this.backgroundCtx = this.background.getContext("2d");
            this.foregroundCtx = this.foreground.getContext("2d");
            this.dotCtx = this.dots.getContext("2d");
            this.planetCanvas = document.createElement("canvas");
            this.planetCanvas.id = "atlasPlanets";
            this.planetCanvas.setAttribute("aria-hidden", "true");
            this.frameElement.prepend(this.background, this.planetCanvas, this.canvas, this.dots, this.foreground);
            this.planets = window.AtlasPlanets ? new window.AtlasPlanets(this.planetCanvas, {
                onChange: () => {
                    this.gpuRoutes?.dispose();
                    this.gpuRoutes = null;
                    this.backgroundKey = null;
                    this.staticKey = null;
                    this.routesPaintKey = null;
                    this.request();
                }
            }) : null;
            this.cache = document.createElement("canvas");
            this.cacheCtx = this.cache.getContext("2d");
            this.routes = [ ...this.drawn ].map(([id, r]) => ({
                id: id,
                r: r,
                solid: new Path2D(r.solidPath),
                future: new Path2D(r.futurePath),
                hit: new Path2D(r.path),
                track: this.timing.createTrack(this.missionById.get(id), r, this.now)
            }));
            for (const entry of this.routes) for (const s of entry.track.secondary) s.canvasPath = new Path2D(s.d);
            this.surfaceBodies = new Set(this.routes.flatMap(e => e.r.segments.filter(s => s.contact === "surface").map(s => s.body)));
            this.routeById = new Map(this.routes.map(r => [ r.id, r ]));
            this.captionOwners = new Map(this.routes.filter(e => e.r.caption).map(e => [ e.r.caption, e.id ]));
            for (const e of this.routes) {
                const circle = e.r.caption?.querySelector("circle");
                if (!circle) continue;
                const x = +circle.getAttribute("cx"), y = +circle.getAttribute("cy");
                let best = Infinity;
                e.captionLength = e.track.metric.length;
                for (const p of e.track.metric.points) {
                    const d = Math.hypot(p.x - x, p.y - y);
                    if (d < best) {
                        best = d;
                        e.captionLength = p.length;
                    }
                }
                if (best > 20) e.captionLength = e.track.metric.length;
            }
            for (const entry of this.routes) this.indexRoute(entry);
            this.promise = this.prepare();
        }
        async prepare() {
            try {
                const mesh = window.AtlasGpuRoutes?.load(this.routes, this.timing);
                const layers = [ "backgroundLayer", "planetArtLayer", "bodyLayer", "annotationLayer" ];
                for (const id of layers) {
                    const node = document.getElementById(id);
                    if (node) this.compile(node, new DOMMatrix, 1, null, id);
                }
                this.compile(this.svg.querySelector(".poster-heading"), new DOMMatrix, 1, null, "heading");
                await Promise.all([ ...this.assets.values() ].map(im => im.decode().catch(() => {})).concat(this.planets?.promise || []));
                this.gpuMesh = await mesh;
                this.setupAccessibleControls();
                this.ready = true;
                this.frameElement.classList.add("canvas-ready");
                this.frameElement.dataset.renderer = "canvas";
                this.resize();
                this.request();
                return true;
            } catch (error) {
                this.frameElement.classList.remove("canvas-ready");
                for (const canvas of [ this.background, this.planetCanvas, this.canvas, this.dots, this.foreground ]) canvas.remove();
                this.frameElement.dataset.renderer = "svg";
                console.warn("Atlas Canvas fallback", error.message);
                return false;
            }
        }
        compile(node, parent, opacity, body, layer, mission = null) {
            if (!node) return;
            const tag = node.tagName.toLowerCase();
            if ([ "defs", "title", "desc", "clippath", "filter" ].includes(tag)) return;
            const style = getComputedStyle(node), transform = node.transform?.baseVal?.consolidate()?.matrix, matrix = transform ? parent.multiply(transform) : parent;
            mission = this.captionOwners.get(node) || mission;
            if (style.display === "none" && !mission) return;
            body = node.dataset?.body || body;
            opacity *= Number(style.opacity || 1);
            if ([ "g", "svg" ].includes(tag)) {
                for (const child of node.children) this.compile(child, matrix, opacity, body, layer, mission);
                return;
            }
            if (![ "circle", "path", "text", "image", "rect" ].includes(tag)) return;
            const attr = name => node.getAttribute(name), number = name => Number(attr(name) || 0), item = {
                tag: tag,
                matrix: matrix,
                opacity: opacity,
                body: body,
                layer: layer,
                mission: mission,
                extra: Boolean(node.closest(".extra-map")),
                fill: style.fill,
                stroke: style.stroke,
                fillOpacity: Number(style.fillOpacity || 1),
                strokeOpacity: Number(style.strokeOpacity || 1),
                width: Number.parseFloat(style.strokeWidth) || .7,
                quiet: node.classList.contains("quiet-label"),
                bodyCircle: node.classList.contains("body-circle")
            };
            if (tag === "path") item.path = new Path2D(attr("d") || "");
            if (tag === "circle") {
                Object.assign(item, {
                    x: number("cx"),
                    y: number("cy"),
                    r: number("r")
                });
                item.path = new Path2D;
                item.path.arc(item.x, item.y, item.r, 0, Math.PI * 2);
            }
            if (tag === "rect") Object.assign(item, {
                x: number("x"),
                y: number("y"),
                w: number("width"),
                h: number("height")
            });
            if (tag === "text") {
                Object.assign(item, {
                    x: number("x"),
                    y: number("y"),
                    text: node.textContent,
                    font: style.font || `${style.fontSize} ${style.fontFamily}`,
                    spacing: style.letterSpacing === "normal" ? "0px" : style.letterSpacing,
                    align: style.textAnchor === "middle" ? "center" : style.textAnchor === "end" ? "right" : "left"
                });
                if (body) {
                    const b = node.getBBox(), corners = [ [ b.x, b.y ], [ b.x + b.width, b.y ], [ b.x, b.y + b.height ], [ b.x + b.width, b.y + b.height ] ].map(([x, y]) => new DOMPoint(x, y).matrixTransform(matrix));
                    this.labelHits.push({
                        body: body,
                        extra: item.extra,
                        quiet: item.quiet,
                        x: Math.min(...corners.map(p => p.x)) - 3,
                        y: Math.min(...corners.map(p => p.y)) - 3,
                        right: Math.max(...corners.map(p => p.x)) + 3,
                        bottom: Math.max(...corners.map(p => p.y)) + 3
                    });
                }
            }
            if (tag === "image") {
                const src = attr("href") || attr("xlink:href");
                let image = this.assets.get(src);
                if (!image) {
                    image = new Image;
                    image.src = src;
                    this.assets.set(src, image);
                }
                const clipId = attr("clip-path")?.match(/#([^)'" ]+)/)?.[1], clip = clipId && this.svg.querySelector(`#${clipId} circle`);
                Object.assign(item, {
                    image: image,
                    x: number("x"),
                    y: number("y"),
                    w: number("width"),
                    h: number("height"),
                    slice: attr("preserveAspectRatio")?.includes("slice"),
                    clip: clip ? {
                        x: +clip.getAttribute("cx"),
                        y: +clip.getAttribute("cy"),
                        r: +clip.getAttribute("r")
                    } : null
                });
            }
            try {
                const b = node.getBBox();
                if (b.width || b.height) {
                    const corners = [ [ b.x, b.y ], [ b.x + b.width, b.y ], [ b.x, b.y + b.height ], [ b.x + b.width, b.y + b.height ] ].map(([x, y]) => new DOMPoint(x, y).matrixTransform(matrix));
                    item.bounds = {
                        x: Math.min(...corners.map(p => p.x)) - 3,
                        y: Math.min(...corners.map(p => p.y)) - 3,
                        right: Math.max(...corners.map(p => p.x)) + 3,
                        bottom: Math.max(...corners.map(p => p.y)) + 3
                    };
                }
            } catch {}
            this.items.push(item);
        }
        setupAccessibleControls() {
            const ns = "http://www.w3.org/2000/svg", layer = document.createElementNS(ns, "g");
            layer.id = "accessibleBodies";
            const background = document.createElementNS(ns, "rect");
            for (const [k, v] of Object.entries({
                x: 0,
                y: 0,
                width: 2e3,
                height: 1e3,
                fill: "transparent",
                "pointer-events": "all"
            })) background.setAttribute(k, v);
            layer.append(background);
            for (const b of this.bodies) {
                const g = document.createElementNS(ns, "g");
                for (const [k, v] of Object.entries({
                    "data-body": b.id,
                    role: "button",
                    tabindex: 0,
                    "aria-label": window.ATLAS_I18N.text("Показать миссии: ") + b.name
                })) g.setAttribute(k, v);
                if (b.extra) {
                    g.setAttribute("class", "extra-map");
                    g.setAttribute("aria-label", "Открыть видео: " + b.name);
                }
                const circle = document.createElementNS(ns, "circle");
                for (const [k, v] of Object.entries({
                    cx: b.x,
                    cy: b.y,
                    r: Math.max(b.r, 9),
                    fill: "transparent",
                    "pointer-events": "all",
                    class: "canvas-body-hit"
                })) circle.setAttribute(k, v);
                g.append(circle);
                layer.append(g);
            }
            for (const node of this.svg.querySelectorAll("[data-body]")) {
                node.dataset.referenceBody = node.dataset.body;
                delete node.dataset.body;
                node.setAttribute("tabindex", "-1");
                node.setAttribute("aria-hidden", "true");
                node.removeAttribute("role");
            }
            this.svg.append(layer);
            this.accessibleLayer = layer;
        }
        indexRoute(entry) {
            for (const s of entry.r.segments) {
                const points = this.timing.flatten(s);
                let previous = null;
                for (const p of points) {
                    if (previous && !p.move) {
                        const left = Math.max(-100, Math.min(p.x, previous.x) - 7), right = Math.min(2100, Math.max(p.x, previous.x) + 7), top = Math.max(-100, Math.min(p.y, previous.y) - 7), bottom = Math.min(900, Math.max(p.y, previous.y) + 7);
                        for (let x = Math.floor(left / 40); x <= Math.floor(right / 40); x++) for (let y = Math.floor(top / 40); y <= Math.floor(bottom / 40); y++) {
                            const key = x + ":" + y;
                            let ids = this.grid.get(key);
                            if (!ids) this.grid.set(key, ids = new Set);
                            ids.add(entry.id);
                        }
                    }
                    previous = p;
                }
            }
        }
        resize() {
            const r = this.frameElement.getBoundingClientRect();
            this.width = r.width;
            this.height = r.height;
            this.dpr = Math.min(devicePixelRatio || 1, 2);
            for (const canvas of [ this.background, this.planetCanvas, this.canvas, this.dots, this.foreground ]) {
                canvas.width = Math.max(1, Math.round(r.width * this.dpr));
                canvas.height = Math.max(1, Math.round(r.height * this.dpr));
            }
            this.staticKey = null;
            this.backgroundKey = null;
            this.routesPaintKey = null;
            this.dotCamera = null;
            this.request();
        }
        syncCamera(box) {
            if (!this.accessibleLayer) return;
            const view = `0 0 ${this.width} ${this.height}`;
            if (this.accessibleView !== view) {
                this.accessibleView = view;
                this.svg.setAttribute("viewBox", view);
            }
            const scale = this.width / box.w, matrix = `matrix(${scale},0,0,${scale},${-box.x * scale},${-box.y * scale})`;
            if (this.accessibleMatrix !== matrix) {
                this.accessibleMatrix = matrix;
                this.accessibleLayer.style.transform = matrix;
            }
        }
        request() {
            if (this.ready && !this.frame) this.frame = requestAnimationFrame(() => {
                this.frame = 0;
                this.render();
            });
        }
        paint() {
            if (!this.ready) return;
            if (this.frame) cancelAnimationFrame(this.frame);
            this.frame = 0;
            this.render();
        }
        invalidate() {
            this.request();
        }
        color(value, item) {
            const id = value?.match(/#([^)'" ]+)/)?.[1];
            if (!id) return value;
            if (id === "sunFill") {
                const g = this.ctx.createRadialGradient(item.x, item.y, 0, item.x, item.y, item.r);
                g.addColorStop(0, "#f4d387");
                g.addColorStop(.8, "#d99956");
                g.addColorStop(1, "#c17d45");
                return g;
            }
            if (id === "planetShade") {
                const g = this.ctx.createRadialGradient(item.x - item.r * .44, item.y - item.r * .52, 0, item.x - item.r * .44, item.y - item.r * .52, item.r * 1.8);
                g.addColorStop(0, "#ffffff1f");
                g.addColorStop(.6, "#0000");
                g.addColorStop(1, "#101a20bf");
                return g;
            }
            return "transparent";
        }
        drawItem(item, state) {
            if (item.extra && !state.showExtras) return;
            if (item.layer === "planetArtLayer" && this.planets?.ready && window.AtlasPlanets.ids.includes(item.body)) return;
            const box = this.paintBox, bounds = item.bounds;
            if (box && bounds && (bounds.right < box.x || bounds.x > box.x + box.w || bounds.bottom < box.y || bounds.y > box.y + box.h)) return;
            const ctx = this.ctx, target = item.body && (state.object === item.body || state.destination === item.body), hover = (this.paintHighlight || this.getHighlight()).body === item.body;
            if (item.quiet && !target && !hover) return;
            if (item.tag === "text" && item.layer === "annotationLayer" && (this.paintHighlight || this.getHighlight()).id) ctx.globalAlpha = .25; else ctx.globalAlpha = item.quiet ? 1 : item.opacity;
            const alpha = ctx.globalAlpha, m = item.matrix;
            ctx.save();
            ctx.transform(m.a, m.b, m.c, m.d, m.e, m.f);
            ctx.lineWidth = target && item.bodyCircle ? 1.8 : item.width;
            if (item.tag === "image") {
                if (item.image.complete && item.image.naturalWidth) {
                    if (item.clip) {
                        ctx.beginPath();
                        ctx.arc(item.clip.x, item.clip.y, item.clip.r, 0, Math.PI * 2);
                        ctx.clip();
                    }
                    const im = item.image, q = (item.slice ? Math.max : Math.min)(item.w / im.naturalWidth, item.h / im.naturalHeight), w = im.naturalWidth * q, h = im.naturalHeight * q;
                    ctx.drawImage(im, item.x + (item.w - w) / 2, item.y + (item.h - h) / 2, w, h);
                }
            } else if (item.tag === "text") {
                ctx.font = item.font;
                ctx.letterSpacing = item.spacing;
                ctx.textAlign = item.align;
                ctx.fillStyle = this.color(item.fill, item);
                ctx.fillText(item.text, item.x, item.y);
            } else {
                let path = item.path;
                if (!path) {
                    path = new Path2D;
                    if (item.tag === "circle") path.arc(item.x, item.y, item.r, 0, Math.PI * 2); else path.rect(item.x, item.y, item.w, item.h);
                }
                if (item.fill && item.fill !== "none") {
                    ctx.globalAlpha = alpha * item.fillOpacity;
                    ctx.fillStyle = this.color(item.fill, item);
                    ctx.fill(path);
                }
                if (item.stroke && item.stroke !== "none") {
                    ctx.globalAlpha = alpha * item.strokeOpacity;
                    ctx.strokeStyle = target && item.bodyCircle ? "#e4c389" : this.color(item.stroke, item);
                    ctx.stroke(path);
                }
            }
            ctx.restore();
            ctx.globalAlpha = 1;
        }
        routeStroke(ctx, path) {
            const width = ctx.lineWidth;
            ctx.lineWidth = width * (this.routeScale ?? 1);
            if (path) ctx.stroke(path); else ctx.stroke();
            ctx.lineWidth = width;
        }
        static routeScale(box, width) {
            const natural = .78 * width / box.w, limit = Math.max(.65, .78 * width / 2e3);
            return Math.min(1, limit / natural);
        }
        prefix(entry, length, ctx = this.ctx, emphasized = false) {
            const points = entry.track.metric.points;
            if (!points.length) return;
            ctx.beginPath();
            let previous = null, future = false;
            ctx.setLineDash([]);
            ctx.lineWidth = emphasized ? 1.6 : .78;
            for (const p of points) {
                if (p.length > length) {
                    if (previous && !p.move) {
                        const f = (length - previous.length) / (p.length - previous.length || 1);
                        ctx.lineTo(previous.x + (p.x - previous.x) * f, previous.y + (p.y - previous.y) * f);
                    }
                    break;
                }
                if (Boolean(p.future) !== future) {
                    this.routeStroke(ctx);
                    ctx.beginPath();
                    ctx.setLineDash(p.future ? [ 4, 4 ] : []);
                    future = Boolean(p.future);
                    if (previous && !p.move) ctx.moveTo(previous.x, previous.y);
                }
                if (p.move || !previous) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
                previous = p;
            }
            this.routeStroke(ctx);
            ctx.setLineDash([]);
        }
        secondary(entry, when, ctx = this.ctx) {
            for (const segment of entry.track.secondary) {
                const progress = this.timing.secondaryPosition(segment, when);
                if (!progress.visible) continue;
                ctx.lineWidth = .7;
                if (segment.metric) this.prefix({
                    track: segment
                }, progress.length, ctx); else this.routeStroke(ctx, segment.canvasPath);
            }
        }
        strokeFull(ctx, entry, alpha = 1) {
            ctx.strokeStyle = entry.r.color;
            ctx.lineWidth = .78;
            ctx.globalAlpha = alpha;
            ctx.setLineDash(entry.r.failed ? [ 2, 4 ] : []);
            this.routeStroke(ctx, entry.solid);
            ctx.globalAlpha = alpha;
            ctx.setLineDash([ 4, 4 ]);
            this.routeStroke(ctx, entry.future);
            ctx.setLineDash([]);
            ctx.globalAlpha = 1;
        }
        static cacheArea(box, q, pad = (box.w < 1999 ? .14 : 0)) {
            const x = Math.floor((box.x - box.w * pad) * q) / q, y = Math.floor((box.y - box.h * pad) * q) / q;
            const width = Math.ceil((box.x + box.w * (1 + pad) - x) * q), height = Math.ceil((box.y + box.h * (1 + pad) - y) * q);
            return {
                x: x,
                y: y,
                q: q,
                width: width,
                height: height,
                right: x + width / q,
                bottom: y + height / q
            };
        }
        static cacheCovers(area, box, q) {
            return Boolean(area && area.q === q && box.x >= area.x && box.y >= area.y && box.x + box.w <= area.right && box.y + box.h <= area.bottom);
        }
        ensureRouteCache(key, box, entries) {
            const q = this.canvas.width / box.w;
            if (this.cacheKey === key && AtlasCanvas.cacheCovers(this.cacheArea, box, q)) return;
            const area = AtlasCanvas.cacheArea(box, q, this.cacheArea && this.cacheArea.q !== q ? 0 : undefined), c = this.cache, ctx = this.cacheCtx;
            c.width = area.width;
            c.height = area.height;
            ctx.setTransform(q, 0, 0, q, -area.x * q, -area.y * q);
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, 2e3, 875);
            ctx.clip();
            for (const entry of entries) this.strokeFull(ctx, entry);
            ctx.restore();
            this.cacheKey = key;
            this.cacheArea = area;
            this.cacheBuilds = (this.cacheBuilds || 0) + 1;
            this.frameElement.dataset.routeCacheBuilds = String(this.cacheBuilds);
        }
        drawRouteCache(ctx, box, alpha) {
            const a = this.cacheArea;
            ctx.save();
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.globalAlpha = alpha;
            ctx.drawImage(this.cache, Math.round((a.x - box.x) * a.q), Math.round((a.y - box.y) * a.q));
            ctx.restore();
        }
        screen(ctx, box) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            const scale = this.canvas.width / box.w;
            ctx.setTransform(scale, 0, 0, scale, -box.x * scale, -box.y * scale);
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
        }
        captionShown(id, clock, positions) {
            const p = positions.get(id), e = this.routeById.get(id);
            return p && (clock.full || p.visible && p.length >= (e.captionLength || 0));
        }
        staticLayers(box, state, clock, positions, highlight, selected, key) {
            if (this.staticKey === key) return;
            this.staticKey = key;
            const animated = this.ctx;
            const backgroundKey = [ box.x, box.y, box.w, box.h, this.width, this.height, state.object, state.destination, highlight.body, state.showExtras ].join("@");
            if (this.backgroundKey !== backgroundKey) {
                this.backgroundKey = backgroundKey;
                this.ctx = this.backgroundCtx;
                this.screen(this.ctx, box);
                this.ctx.fillStyle = "#172125";
                this.ctx.fillRect(box.x, box.y, box.w, box.h);
                this.ctx.strokeStyle = "#c3cec709";
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                for (let x = 0; x <= 2e3; x += 100) {
                    this.ctx.moveTo(x, 0);
                    this.ctx.lineTo(x, 1e3);
                }
                for (let y = 0; y <= 1e3; y += 100) {
                    this.ctx.moveTo(0, y);
                    this.ctx.lineTo(2e3, y);
                }
                this.ctx.stroke();
                for (const item of this.items) if ([ "backgroundLayer", "planetArtLayer" ].includes(item.layer)) this.drawItem(item, state);
            }
            this.ctx = this.foregroundCtx;
            this.screen(this.ctx, box);
            for (const b of this.bodies) if (b.id !== "sun" && b.r <= 11 && (!b.extra || state.showExtras) && b.x + b.r + 2 >= box.x && b.x - b.r - 2 <= box.x + box.w && b.y + b.r + 2 >= box.y && b.y - b.r - 2 <= box.y + box.h) {
                this.ctx.fillStyle = "#172125";
                this.ctx.beginPath();
                this.ctx.arc(b.x, b.y, b.r + (this.surfaceBodies?.has(b.id) ? 0 : 1.1), 0, Math.PI * 2);
                this.ctx.fill();
            }
            for (const item of this.items) if (item.layer === "planetArtLayer" && item.body && this.bodies.some(b => b.id === item.body && b.r <= 11)) this.drawItem(item, state);
            for (const item of this.items) if ([ "bodyLayer", "annotationLayer", "heading" ].includes(item.layer) && (!item.mission || this.captionShown(item.mission, clock, positions))) this.drawItem(item, state);
            const ctx = this.ctx;
            if (selected && clock.full && state.selected === selected.id) {
                ctx.save();
                ctx.beginPath();
                ctx.rect(0, 0, 2e3, 875);
                ctx.clip();
                ctx.strokeStyle = "#e8d4a4";
                ctx.fillStyle = "#172125";
                ctx.lineWidth = 1.2 * this.routeScale;
                for (const p of selected.r.points) {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 3 * this.routeScale, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.stroke();
                }
                ctx.restore();
            }
            if (highlight.topic) {
                const b = this.bodies.find(b => b.id === highlight.topic.body);
                if (b) {
                    ctx.strokeStyle = "#e4c389";
                    ctx.lineWidth = 1.2;
                    ctx.beginPath();
                    ctx.arc(b.x, b.y, b.r + 4, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.font = "11px Bahnschrift, Arial, sans-serif";
                    ctx.letterSpacing = "0px";
                    ctx.textAlign = "center";
                    const text = highlight.topic.name + " · программа", w = ctx.measureText(text).width, y = b.y + b.r + 72;
                    ctx.fillStyle = "#172125";
                    ctx.fillRect(b.x - w / 2 - 8, y - 14, w + 16, 23);
                    ctx.fillStyle = "#e4c389";
                    ctx.fillText(text, b.x, y);
                }
            }
            if (selected && clock.full && state.selected === selected.id) {
                const solar = selected.r.solarOrbits?.at(-1), point = solar ? {
                    x: solar.cx + solar.rx - 15,
                    y: 200
                } : [ ...selected.r.points ].reverse().find(p => p.x > 160 && p.x < 1920 && p.y > 25 && p.y < 825);
                if (point) {
                    ctx.font = "11px Consolas, monospace";
                    ctx.letterSpacing = "0px";
                    ctx.textAlign = "left";
                    ctx.fillStyle = "#e4c389";
                    ctx.fillText(this.missionById.get(selected.id).name, point.x + 10, point.y - 8);
                }
            }
            this.ctx = animated;
        }
        render() {
            if (!this.ready || !this.width) return;
            const start = performance.now(), ctx = this.ctx, box = this.getBox(), state = this.getState(), clock = this.getClock(), highlight = this.getHighlight(), visible = this.getVisible();
            this.paintHighlight = highlight;
            this.paintBox = box;
            this.syncCamera(box);
            if (this.visibleMissions !== visible) {
                this.visibleMissions = visible;
                this.visibleEntries = visible.map(m => this.routeById.get(m.id)).filter(Boolean);
                this.entriesKey = this.visibleEntries.map(e => e.id).join("|");
                this.captionKey = this.visibleEntries.filter(e => e.r.caption).map(e => e.id).join("|");
                this.positions = new Map;
            }
            const entries = this.visibleEntries, positions = this.positions;
            for (const e of entries) positions.set(e.id, this.timing.position(e.track, clock.time, clock.mode));
            const complete = clock.full ? entries : entries.filter(e => positions.get(e.id).complete || !e.track.timed), key = clock.full ? this.entriesKey : complete.map(e => e.id).join("|");
            this.currentComplete = complete;
            if (this.planets?.ready && window.AtlasGpuRoutes && !this.gpuRoutes) {
                this.gpuRoutes = new window.AtlasGpuRoutes(this.planets.gl, this.routes, this.timing, this.gpuMesh);
                this.gpuRoutes.warm(this.canvas.width, this.canvas.height, this.dpr);
            }
            const gpu = Boolean(this.planets?.ready && this.gpuRoutes?.ready && (box.w < 1999 || !clock.full));
            this.frameElement.dataset.routeRenderer = gpu ? "gpu" : "canvas";
            this.routeScale = AtlasCanvas.routeScale(box, this.width);
            if (!gpu) this.ensureRouteCache(key + "@" + this.routeScale, box, complete);
            const cameraKey = [ box.x, box.y, box.w, box.h, this.width, this.height ].join("|");
            const selected = highlight.id && this.routeById.get(highlight.id), visibleNames = clock.full ? this.captionKey : entries.filter(e => e.r.caption && this.captionShown(e.id, clock, positions)).map(e => e.id).join("|");
            this.staticLayers(box, state, clock, positions, highlight, selected, [ cameraKey, visibleNames, clock.full, highlight.id, highlight.body, highlight.topic?.name, state.selected, state.object, state.destination, state.showExtras ].join("@"));
            if (this.planets?.ready) {
                const scale = this.canvas.width / box.w;
                this.planets.clock(start, clock.animating ?? (clock.playing && !document.hidden));
                this.planets.draw(this.bodies.filter(b => window.AtlasPlanets.ids.includes(b.id)).map(b => ({
                    id: b.id,
                    x: (b.x - box.x) * scale,
                    y: (b.y - box.y) * scale,
                    r: b.r * scale
                })));
                this.frameElement.dataset.planets = "webgl";
            } else this.frameElement.dataset.planets = "static";
            if (gpu) this.gpuRoutes.draw(entries, positions, clock, box, this.canvas.width, this.canvas.height, this.dpr, highlight, this.routeScale);
            if (clock.time < this.previousTime || clock.mode !== this.previousMode) this.routesPaintKey = null;
            this.previousTime = clock.time;
            this.previousMode = clock.mode;
            const paintKey = [ gpu, key, cameraKey, highlight.id, state.selected ].join("@"), repaint = !gpu && !clock.full || paintKey !== this.routesPaintKey;
            if (repaint) {
                this.completedDots = new Set;
                this.routesPaintKey = gpu || clock.full ? paintKey : null;
                this.screen(ctx, box);
                if (!gpu) {
                    this.drawRouteCache(ctx, box, highlight.id ? .18 : 1);
                    ctx.globalAlpha = 1;
                    ctx.save();
                    ctx.beginPath();
                    ctx.rect(0, 0, 2e3, 875);
                    ctx.clip();
                    if (!clock.full) {
                        for (const e of entries) {
                            const p = positions.get(e.id);
                            if (!p.visible || p.complete || p.untimed) continue;
                            ctx.strokeStyle = e.r.color;
                            ctx.lineWidth = 1.6;
                            ctx.globalAlpha = highlight.id && highlight.id !== e.id ? .15 : 1;
                            this.prefix(e, p.length);
                            this.secondary(e, clock.mode === "together" ? e.track.launch + clock.time : clock.time);
                        }
                    }
                    if (selected && entries.some(e => e.id === selected.id)) {
                        ctx.strokeStyle = selected.r.color;
                        ctx.lineWidth = 1.6;
                        ctx.globalAlpha = 1;
                        if (clock.full) {
                            this.routeStroke(ctx, selected.solid);
                            ctx.setLineDash([ 4, 4 ]);
                            this.routeStroke(ctx, selected.future);
                            ctx.setLineDash([]);
                        } else {
                            const p = positions.get(selected.id);
                            if (p.visible) this.prefix(selected, p.length, ctx, true);
                        }
                    }
                    ctx.restore();
                    ctx.globalAlpha = 1;
                }
            }
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, 2e3, 875);
            ctx.clip();
            for (const e of entries) {
                const p = positions.get(e.id);
                if (!p.visible || !p.complete || !p.point || p.untimed || this.completedDots.has(e.id)) continue;
                this.completedDots.add(e.id);
                ctx.globalAlpha = .45;
                ctx.fillStyle = e.r.color;
                ctx.strokeStyle = "#172125";
                ctx.lineWidth = .45 * this.routeScale;
                ctx.beginPath();
                ctx.arc(p.point.x, p.point.y, .8 * this.routeScale, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }
            ctx.restore();
            ctx.globalAlpha = 1;
            const dots = this.dotCtx, scale = this.canvas.width / box.w;
            dots.setTransform(1, 0, 0, 1, 0, 0);
            if (this.dotCamera !== cameraKey) {
                dots.clearRect(0, 0, this.dots.width, this.dots.height);
                this.dotCamera = cameraKey;
            } else for (const r of this.dotRects || []) dots.clearRect(r.x, r.y, r.w, r.h);
            this.dotRects = [];
            dots.setTransform(scale, 0, 0, scale, -box.x * scale, -box.y * scale);
            dots.save();
            dots.beginPath();
            dots.rect(0, 0, 2e3, 875);
            dots.clip();
            for (const e of entries) {
                const p = positions.get(e.id);
                if (!p.visible || p.complete || !p.point || p.untimed || p.point.x < box.x - 3 || p.point.x > box.x + box.w + 3 || p.point.y < box.y - 3 || p.point.y > box.y + box.h + 3) continue;
                const radius = 1.6 * this.routeScale, pad = Math.ceil((radius + .5 * this.routeScale) * scale) + 2, x = Math.floor((p.point.x - box.x) * scale), y = Math.floor((p.point.y - box.y) * scale);
                this.dotRects.push({
                    x: x - pad,
                    y: y - pad,
                    w: pad * 2 + 2,
                    h: pad * 2 + 2
                });
                dots.fillStyle = e.r.color;
                dots.strokeStyle = "#172125";
                dots.lineWidth = .45 * this.routeScale;
                dots.beginPath();
                dots.arc(p.point.x, p.point.y, radius, 0, Math.PI * 2);
                dots.fill();
                dots.stroke();
            }
            dots.restore();
            dots.globalAlpha = 1;
            const ended = performance.now();
            if (this.lastRender) {
                const delta = start - this.lastRender;
                if (delta < 250) {
                    this.intervalSum = (this.intervalSum || 0) + delta;
                    this.intervalCount = (this.intervalCount || 0) + 1;
                }
            }
            this.lastRender = start;
            this.frames++;
            this.drawMs += ended - start;
            if (this.frames % 30 === 0) {
                this.frameElement.dataset.drawMs = (this.drawMs / this.frames).toFixed(2);
                this.frameElement.dataset.frames = this.frames;
                this.frameElement.dataset.frameIntervalMs = ((this.intervalSum || 0) / (this.intervalCount || 1)).toFixed(2);
            }
        }
        exportPNG(timeline) {
            if (!this.ready || !this.width) throw Error("Map not ready");
            this.paint();
            const image = document.createElement("canvas"), ctx = image.getContext("2d"), width = this.width, ratio = this.canvas.width / width;
            const legend = timeline.querySelector(".legend"), legendStyle = getComputedStyle(legend), font = legendStyle.font || `${legendStyle.fontSize} ${legendStyle.fontFamily}`, fontSize = parseFloat(legendStyle.fontSize) || 10;
            const pad = 16, lineHeight = Math.max(18, fontSize * 1.8), rows = [];
            let x = pad, y = this.height + pad;
            ctx.font = font;
            for (const node of legend.children) {
                const line = node.querySelector(".legend-line"), text = node.textContent.trim(), size = ctx.measureText(text).width + (line ? 30 : 0);
                if (x > pad && x + size > width - pad) {
                    x = pad;
                    y += lineHeight;
                }
                rows.push({
                    x: x,
                    y: y,
                    text: text,
                    line: line,
                    color: line ? getComputedStyle(line).getPropertyValue("--route-color").trim() || "#c6c9c8" : null
                });
                x += size + 18;
            }
            const legendBottom = y + lineHeight, compact = width < 640, trackLeft = compact ? pad : 180, trackRight = width - pad;
            const trackY = legendBottom + (compact ? 65 : 43), tickY = trackY + 24, footerY = tickY + 28, height = footerY + 14;
            image.width = this.canvas.width;
            image.height = Math.ceil(height * ratio);
            ctx.scale(ratio, ratio);
            ctx.fillStyle = "#172125";
            ctx.fillRect(0, 0, image.width / ratio, image.height / ratio);
            for (const layer of [ this.background, this.planetCanvas, this.canvas, this.dots, this.foreground ]) ctx.drawImage(layer, 0, 0, width, this.height);
            ctx.font = font;
            ctx.textBaseline = "top";
            ctx.fillStyle = legendStyle.color;
            ctx.lineCap = "butt";
            for (const row of rows) {
                if (row.line) {
                    ctx.strokeStyle = row.color;
                    ctx.lineWidth = 1;
                    ctx.setLineDash(row.line.classList.contains("dashed") ? [ 4, 3 ] : []);
                    ctx.beginPath();
                    ctx.moveTo(row.x, row.y + fontSize * .6);
                    ctx.lineTo(row.x + 22, row.y + fontSize * .6);
                    ctx.stroke();
                    ctx.setLineDash([]);
                }
                ctx.fillText(row.text, row.x + (row.line ? 30 : 0), row.y);
            }
            const border = "#3e494d";
            ctx.strokeStyle = border;
            ctx.lineWidth = 1;
            ctx.strokeRect(.5, .5, width - 1, height - 1);
            ctx.beginPath();
            ctx.moveTo(0, this.height + .5);
            ctx.lineTo(width, this.height + .5);
            ctx.moveTo(0, legendBottom + .5);
            ctx.lineTo(width, legendBottom + .5);
            ctx.stroke();
            const label = timeline.querySelector("#timeLabel"), value = timeline.querySelector("#yearValue"), range = timeline.querySelector("#year");
            const labelStyle = getComputedStyle(label), valueStyle = getComputedStyle(value);
            ctx.fillStyle = labelStyle.color;
            ctx.font = labelStyle.font;
            ctx.fillText(label.textContent, pad, legendBottom + 15);
            const labelWidth = ctx.measureText(label.textContent).width;
            ctx.fillStyle = valueStyle.color;
            ctx.font = valueStyle.font;
            ctx.fillText(value.textContent, pad + (compact ? labelWidth + 16 : 0), legendBottom + (compact ? 12 : 34));
            const min = Number(range.min), max = Number(range.max), fraction = Math.max(0, Math.min(1, (Number(range.value) - min) / (max - min || 1))), trackWidth = trackRight - trackLeft;
            ctx.lineCap = "round";
            ctx.lineWidth = 3;
            ctx.strokeStyle = "#4a5757";
            ctx.beginPath();
            ctx.moveTo(trackLeft, trackY);
            ctx.lineTo(trackRight, trackY);
            ctx.stroke();
            ctx.strokeStyle = "#e4c389";
            ctx.beginPath();
            ctx.moveTo(trackLeft, trackY);
            ctx.lineTo(trackLeft + trackWidth * fraction, trackY);
            ctx.stroke();
            ctx.fillStyle = "#e4c389";
            ctx.beginPath();
            ctx.arc(trackLeft + trackWidth * fraction, trackY, 5, 0, Math.PI * 2);
            ctx.fill();
            const ticks = timeline.querySelector("#yearTicks");
            ctx.font = getComputedStyle(ticks).font || "9px Consolas, monospace";
            ctx.fillStyle = getComputedStyle(ticks).color;
            const tickNodes = [ ...ticks.children ], lastTick = tickNodes.at(-1), lastWidth = ctx.measureText(lastTick?.textContent || "").width;
            let previousRight = -Infinity;
            for (const [i, tick] of tickNodes.entries()) {
                const last = i === tickNodes.length - 1, position = (parseFloat(tick.style.left) || 0) / 100, tx = trackLeft + trackWidth * position, w = ctx.measureText(tick.textContent).width, left = i === 0 ? tx : last ? tx - w : tx - w / 2, right = left + w;
                if (i !== 0 && !last && (left < previousRight + 8 || right > trackRight - lastWidth - 8)) continue;
                ctx.textAlign = i === 0 ? "left" : last ? "right" : "center";
                ctx.fillText(tick.textContent, tx, tickY);
                previousRight = right;
            }
            const marker = timeline.querySelector("#currentYearMarker");
            if (!marker.hidden) {
                const mx = trackLeft + trackWidth * Math.max(0, Math.min(1, (parseFloat(marker.style.left) || 0) / 100));
                ctx.fillStyle = "#e4c389";
                ctx.font = font;
                ctx.textAlign = mx > trackRight - 65 ? "right" : mx < trackLeft + 65 ? "left" : "center";
                ctx.fillText(marker.textContent, mx, trackY - 23);
                ctx.strokeStyle = "#e4c389";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(mx, trackY - 9);
                ctx.lineTo(mx, trackY - 4);
                ctx.stroke();
            }
            ctx.font = font;
            ctx.textAlign = "right";
            ctx.fillStyle = legendStyle.color;
            ctx.fillText("scitopus.com", width - pad, this.height - pad - fontSize);
            const date = document.getElementById("playbackDate");
            if (date && !date.hidden) {
                ctx.textAlign = "left";
                const available = width - ctx.measureText("scitopus.com").width - pad * 3;
                ctx.save();
                ctx.beginPath();
                ctx.rect(pad, footerY, Math.max(0, available), lineHeight);
                ctx.clip();
                ctx.fillText(date.textContent, pad, footerY);
                ctx.restore();
            }
            return new Promise((resolve, reject) => image.toBlob(blob => blob ? resolve(blob) : reject(Error("PNG unavailable")), "image/png"));
        }
        hit(x, y, click = false) {
            const state = this.getState(), clock = this.getClock(), ids = new Set(this.getVisible().map(m => m.id));
            const tolerance = 8 * this.getBox().w / this.width, radius = b => Math.max(b.r, b.r <= 11 ? tolerance : 8), candidatesBody = this.bodies.filter(b => (!b.extra || state.showExtras) && Math.hypot(x - b.x, y - b.y) <= radius(b));
            candidatesBody.sort((a, b) => Math.hypot(x - a.x, y - a.y) / radius(a) - Math.hypot(x - b.x, y - b.y) / radius(b));
            if (candidatesBody.length) return {
                body: candidatesBody[0].id
            };
            for (const b of this.labelHits) if ((!b.extra || state.showExtras) && (!b.quiet || state.object === b.body || state.destination === b.body || this.getHighlight().body === b.body) && x >= b.x && x <= b.right && y >= b.y && y <= b.bottom) return {
                body: b.body
            };
            if (y > 875) return {};
            this.probe.lineWidth = 5 * this.getBox().w / this.width;
            this.probe.setLineDash([]);
            const candidates = [ ...this.grid.get(Math.floor(x / 40) + ":" + Math.floor(y / 40)) || [] ].reverse();
            for (const id of candidates) {
                if (!ids.has(id)) continue;
                const entry = this.routeById.get(id), p = this.timing.position(entry.track, clock.time, clock.mode);
                if (!clock.full && !p.visible) continue;
                if (clock.full || p.complete || p.untimed) {
                    if (this.probe.isPointInStroke(entry.hit, x, y)) return {
                        mission: id
                    };
                    continue;
                }
                let previous = null;
                const tolerance = this.probe.lineWidth / 2;
                for (const b of entry.track.metric.points) {
                    if (previous && !b.move) {
                        const last = b.length > p.length ? this.timing.pointAt(entry.track.metric, p.length) : b, dx = last.x - previous.x, dy = last.y - previous.y, t = Math.max(0, Math.min(1, ((x - previous.x) * dx + (y - previous.y) * dy) / (dx * dx + dy * dy || 1)));
                        if (Math.hypot(x - previous.x - t * dx, y - previous.y - t * dy) <= tolerance) return {
                            mission: id
                        };
                    }
                    if (b.length > p.length) break;
                    previous = b;
                }
                const when = clock.mode === "together" ? entry.track.launch + clock.time : clock.time;
                for (const s of entry.track.secondary) {
                    const progress = this.timing.secondaryPosition(s, when);
                    if (!progress.visible) continue;
                    if (!s.metric) {
                        if (this.probe.isPointInStroke(s.canvasPath, x, y)) return {
                            mission: id
                        };
                        continue;
                    }
                    let previous = null;
                    for (const p of s.metric.points) {
                        if (p.length > progress.length) break;
                        if (previous && !p.move) {
                            const dx = p.x - previous.x, dy = p.y - previous.y, t = Math.max(0, Math.min(1, ((x - previous.x) * dx + (y - previous.y) * dy) / (dx * dx + dy * dy || 1)));
                            if (Math.hypot(x - previous.x - t * dx, y - previous.y - t * dy) <= this.probe.lineWidth / 2) return {
                                mission: id
                            };
                        }
                        previous = p;
                    }
                }
            }
            return {};
        }
    }
    window.AtlasCanvas = AtlasCanvas;
})();