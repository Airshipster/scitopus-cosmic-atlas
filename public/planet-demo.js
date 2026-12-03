(() => {
    "use strict";
    const planets = [ [ "mercury", "Меркурий", "#99958a" ], [ "venus", "Венера", "#d8ba7d" ], [ "earth", "Земля", "#4b89ad" ], [ "mars", "Марс", "#bb7455" ], [ "jupiter", "Юпитер", "#bfa88e" ], [ "saturn", "Сатурн", "#d3c295" ], [ "uranus", "Уран", "#a6d8d3" ], [ "neptune", "Нептун", "#5788c6" ] ], $ = id => document.getElementById(id), board = $("planetBoard"), canvas = $("planetCanvas"), labels = $("planetLabels"), vectors = $("vectorBoard");
    let mode = "photo", playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, angle = 0, last = 0, raf = 0, visible = true, quality = "512", engine;
    for (const [i, [id, name, color]] of planets.entries()) {
        const label = document.createElement("div");
        label.className = "planet-cell";
        label.append(Object.assign(document.createElement("span"), {
            textContent: name
        }));
        labels.append(label);
        const vector = document.createElement("div");
        vector.className = "planet-cell";
        const bands = Array.from({
            length: 7
        }, (_, j) => '<path d="M-60 ' + (-38 + j * 12) + " Q 0 " + (-25 + j * 12) + " 60 " + (-38 + j * 12) + '" fill="none" stroke="' + (j % 2 ? "#fff" : "#1a2629") + '" stroke-opacity=".18" stroke-width="' + (i > 3 ? 7 : 2) + '"/>').join(""), land = '<path d="M-40-24 -23-35 -10-26 -16-13 -5-2 -12 9 -26 4 -32-12Z M8 8 26 2 34 14 24 35 12 29 17 19Z M27-38 47-29 40-13 25-12 15-23Z" fill="#9aaf79"/>';
        vector.innerHTML = '<svg viewBox="-75 -75 150 150" aria-label="' + name + '"><defs><clipPath id="disc-' + id + '"><circle r="48"/></clipPath><radialGradient id="shade-' + id + '" cx=".25" cy=".25" r=".85"><stop stop-color="#fff" stop-opacity=".15"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>' + (id === "saturn" ? '<ellipse rx="73" ry="20" transform="rotate(45)" fill="none" stroke="#b9ae8a" stroke-width="8"/>' : "") + '<circle r="48" fill="' + color + '"/><g clip-path="url(#disc-' + id + ')"><g class="texture-strip">' + [ 0, 120 ].map(x => '<g transform="translate(' + x + ' 0)">' + (id === "earth" ? land : bands) + "</g>").join("") + '</g></g><circle r="48" fill="url(#shade-' + id + ')"/></svg><span>' + name + "</span>";
        vectors.append(vector);
    }
    function status(text) {
        $("demoStatus").textContent = text;
    }
    function resize() {
        const r = board.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = Math.round(r.width * dpr);
        canvas.height = Math.round(r.height * dpr);
        draw();
    }
    async function load(size) {
        status("Загружаем " + size + " × " + size / 2 + "…");
        if (await engine.load(size)) {
            quality = size;
            status(size === "512" ? "8 текстур: 91 778 байт · один WebGL-контекст" : "8 текстур: 310 990 байт · один WebGL-контекст");
            draw();
        } else status("Не удалось загрузить текстуры. Доступен векторный вариант.");
    }
    function draw() {
        if (!engine || mode !== "photo") return;
        engine.angle = angle;
        const cols = matchMedia("(max-width:650px)").matches ? 2 : 4, rows = 8 / cols, w = canvas.width / cols, h = canvas.height / rows, r = Math.min(w, h) * .31;
        engine.draw(planets.map(([id], i) => ({
            id: id,
            x: (i % cols + .5) * w,
            y: (Math.floor(i / cols) + .46) * h,
            r: id === "saturn" ? r * .62 : r
        })));
    }
    function controls() {
        document.body.classList.toggle("is-paused", !playing);
        $("pause").textContent = playing ? "Приостановить" : "Воспроизвести";
        $("photoMode").setAttribute("aria-pressed", String(mode === "photo"));
        $("vectorMode").setAttribute("aria-pressed", String(mode === "vector"));
        canvas.hidden = labels.hidden = mode !== "photo";
        vectors.hidden = mode !== "vector";
        $("textureSize").disabled = mode !== "photo";
    }
    function tick(t) {
        raf = 0;
        if (!playing || document.hidden || !visible) {
            last = 0;
            return;
        }
        if (last) angle += (t - last) / 6e4;
        last = t;
        draw();
        raf = requestAnimationFrame(tick);
    }
    function sync() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        last = 0;
        controls();
        if (playing && !document.hidden && visible) raf = requestAnimationFrame(tick); else draw();
    }
    $("pause").addEventListener("click", () => {
        playing = !playing;
        sync();
    });
    $("photoMode").addEventListener("click", () => {
        if (!engine?.ready) return;
        mode = "photo";
        status(quality === "512" ? "8 текстур: 91 778 байт · один WebGL-контекст" : "8 текстур: 310 990 байт · один WebGL-контекст");
        sync();
    });
    $("vectorMode").addEventListener("click", () => {
        mode = "vector";
        status("SVG: геометрия без растровых изображений · условный рисунок");
        sync();
    });
    $("textureSize").addEventListener("change", e => load(e.target.value));
    document.addEventListener("visibilitychange", sync);
    new ResizeObserver(resize).observe(board);
    new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
    }).observe(board);
    engine = new window.AtlasPlanets(canvas, {
        size: 512,
        onChange: draw
    });
    engine.promise.then(ready => {
        if (ready) status("8 текстур: 91 778 байт · один WebGL-контекст"); else {
            mode = "vector";
            $("photoMode").disabled = true;
            status("WebGL недоступен: показана векторная версия.");
        }
        sync();
    });
    resize();
    sync();
})();