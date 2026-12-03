"use strict";

(() => {
    const stage = document.getElementById("atlasStage");
    const atlas = document.querySelector(".atlas");
    const map = document.getElementById("map");
    if (!stage || !atlas || !map) return;
    const mobile = matchMedia("(max-width: 639px)");
    const en = new URLSearchParams(location.search).get("lang") === "en";
    const tr = (ru, english) => en ? english : ru;
    let dispose = null;
    function mount() {
        const bar = document.createElement("div");
        bar.className = "mobile-panel-bar";
        const backdrop = document.createElement("div");
        backdrop.className = "mobile-panel-backdrop";
        backdrop.hidden = true;
        stage.prepend(bar, backdrop);
        const panels = [], moved = [];
        let active = null;
        function relocate(node, target) {
            if (!node || !node.parentNode) return;
            const marker = document.createComment("mobile-panel-position");
            node.before(marker);
            moved.push([ node, marker ]);
            target.append(node);
        }
        function show(panel, restoreFocus = true) {
            active = panel;
            for (const item of panels) {
                item.panel.hidden = item !== panel;
                item.button.setAttribute("aria-expanded", String(item === panel));
            }
            backdrop.hidden = !panel;
            document.body.classList.toggle("mobile-panel-open", !!panel);
            if (panel) panel.close.focus(); else if (restoreFocus && show.lastButton) show.lastButton.focus();
            if (panel) show.lastButton = panel.button;
        }
        function add(title) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = title;
            button.setAttribute("aria-expanded", "false");
            button.setAttribute("aria-haspopup", "dialog");
            const panel = document.createElement("section");
            panel.className = "mobile-panel";
            panel.hidden = true;
            panel.setAttribute("role", "dialog");
            panel.setAttribute("aria-modal", "true");
            panel.setAttribute("aria-label", title);
            const head = document.createElement("div");
            head.className = "mobile-panel-head";
            const label = document.createElement("strong");
            label.textContent = title;
            const close = document.createElement("button");
            close.type = "button";
            close.className = "mobile-panel-close";
            close.textContent = "×";
            close.setAttribute("aria-label", tr("Закрыть", "Close"));
            const content = document.createElement("div");
            content.className = "mobile-panel-content";
            head.append(label, close);
            panel.append(head, content);
            stage.append(panel);
            bar.append(button);
            const item = {
                button: button,
                panel: panel,
                close: close,
                content: content
            };
            panels.push(item);
            button.addEventListener("click", () => show(item));
            close.addEventListener("click", () => show(null));
            return content;
        }
        const filters = add(tr("Фильтры", "Filters"));
        const legend = add(tr("Легенда", "Legend"));
        const settings = add(tr("Настройки", "Settings"));
        relocate(document.querySelector(".filterbar"), filters);
        relocate(stage.querySelector(".legend"), legend);
        relocate(stage.querySelector(".playbackbar"), settings);
        relocate(stage.querySelector(".plans-switch"), filters);
        relocate(stage.querySelector(".map-actions"), settings);
        const zoom = document.createElement("div");
        zoom.className = "mobile-map-zoom";
        zoom.addEventListener("pointerdown", event => event.stopPropagation());
        zoom.addEventListener("click", event => event.stopPropagation());
        for (const [text, id, ru, english] of [ [ "−", "zoomOut", "Уменьшить", "Zoom out" ], [ "+", "zoomIn", "Увеличить", "Zoom in" ], [ "⌂", "fitMap", "Вся карта", "Fit map" ] ]) {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = text;
            button.setAttribute("aria-label", tr(ru, english));
            button.addEventListener("click", () => document.getElementById(id).click());
            zoom.append(button);
        }
        map.append(zoom);
        const onBackdrop = () => show(null);
        backdrop.addEventListener("click", onBackdrop);
        const onKey = event => {
            if (!active) return;
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopImmediatePropagation();
                show(null);
            }
            if (event.key !== "Tab") return;
            const nodes = [ ...active.panel.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),summary,[tabindex]:not([tabindex="-1"])') ].filter(el => el.getClientRects().length);
            if (!nodes.length) return;
            if (event.shiftKey && document.activeElement === nodes[0]) {
                event.preventDefault();
                nodes.at(-1).focus();
            } else if (!event.shiftKey && document.activeElement === nodes.at(-1)) {
                event.preventDefault();
                nodes[0].focus();
            }
        };
        document.addEventListener("keydown", onKey, true);
        dispose = () => {
            show(null, false);
            document.removeEventListener("keydown", onKey, true);
            for (const [node, marker] of moved.reverse()) marker.replaceWith(node);
            for (const item of panels) item.panel.remove();
            backdrop.remove();
            bar.remove();
            zoom.remove();
            dispose = null;
        };
    }
    function update() {
        if (mobile.matches && !dispose) mount(); else if (!mobile.matches && dispose) dispose();
    }
    mobile.addEventListener("change", update);
    update();
})();