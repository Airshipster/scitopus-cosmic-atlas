(() => {
    "use strict";
    if (window.ATLAS_I18N?.lang !== "ru") return;
    const el = (tag, className, text) => {
        const n = document.createElement(tag);
        if (className) n.className = className;
        if (text !== undefined) n.textContent = text;
        return n;
    };
    const date = value => {
        const d = new Date(value);
        return Number.isFinite(+d) ? d.toLocaleDateString("ru-RU", {
            timeZone: "UTC"
        }) : "не указана";
    };
    const family = id => id.startsWith("voyager") ? "voyager" : id.startsWith("pioneer") ? "pioneer" : id.startsWith("apollo") ? "apollo" : id.startsWith("venera") ? "venera" : /^luna(?!r)/.test(id) ? "luna" : id.startsWith("mariner") ? "mariner" : id.startsWith("ranger") ? "ranger" : id.startsWith("surveyor") ? "surveyor" : id.startsWith("exomars") ? "exomars" : null;
    class AtlasVideos {
        constructor(options) {
            Object.assign(this, options);
            this.data = null;
            this.failed = false;
            this.mounts = new Map;
            this.observers = new Set;
            this.avatars = window.ATLAS_CHANNEL_AVATARS?.channels || {};
            this.promise = this.load();
        }
        async load() {
            await Promise.resolve();
            try {
                const data = window.ATLAS_VIDEO_LIBRARY || await fetch("assets/video-library.json").then(r => {
                    if (!r.ok) throw Error("Video catalogue " + r.status);
                    return r.json();
                });
                if (!data?.meta || !Array.isArray(data.entities) || !data.matches || !data.videos) throw Error("Invalid video catalogue");
                this.data = data;
                this.channelById = new Map(data.channels.map(channel => [ channel.id, channel ]));
                this.entities = new Map(data.entities.map(e => [ e.key, e ]));
                this.exactNames = new Map;
                for (const [id, aliases] of Object.entries(data.searchAliases || {})) for (const alias of aliases) {
                    const key = this.compact(alias);
                    if (!this.exactNames.has(key)) this.exactNames.set(key, new Set);
                    this.exactNames.get(key).add(id);
                }
                this.renderObjects();
                this.about();
                this.onReady?.();
                for (const [node, key] of this.mounts) if (node.isConnected) this.renderSection(node, key);
            } catch {
                this.failed = true;
                this.onReady?.();
                for (const node of this.mounts.keys()) if (node.isConnected) node.textContent = "Не удалось загрузить видеотеку. Попробуйте обновить страницу.";
            }
        }
        count(key) {
            return this.data ? this.data.matches[key]?.length || 0 : null;
        }
        compact(value) {
            return String(value).normalize("NFKC").toLowerCase().replace(/ё/g, "е").replace(/[^a-zа-я0-9]/g, "");
        }
        exactMissions(query) {
            return this.exactNames?.get(this.compact(query)) || null;
        }
        matchesMission(id, query) {
            const q = this.compact(query);
            return Boolean(q && this.data?.searchAliases?.[id]?.some(a => this.compact(a).includes(q)));
        }
        disconnectLists() {
            for (const observer of this.observers) observer.disconnect();
            this.observers.clear();
        }
        stopVideo(restore = true) {
            const preview = this.activePlayer?.preview;
            this.activePlayer = null;
            if (this.playerMedia) this.playerMedia.replaceChildren();
            if (this.playerDialog?.open) this.playerDialog.close();
            if (restore && preview?.isConnected) preview.focus({
                preventScroll: true
            });
        }
        clearMedia() {
            this.stopVideo(false);
            this.disconnectLists();
        }
        openVideo(video, preview) {
            this.stopVideo(false);
            if (!this.playerDialog) {
                const dialog = el("dialog", "video-dialog"), panel = el("div", "video-modal-panel"), media = el("div", "video-modal-media"), close = el("button", "video-modal-close", "×"), info = el("div", "video-modal-info"), title = el("h2"), channel = el("a", "video-modal-channel"), avatar = el("img", "video-avatar"), channelName = el("span");
                avatar.alt = "";
                avatar.width = 28;
                avatar.height = 28;
                avatar.draggable = false;
                avatar.referrerPolicy = "no-referrer";
                avatar.addEventListener("error", () => {
                    avatar.hidden = true;
                });
                channel.append(avatar, channelName);
                channel.target = "_blank";
                channel.rel = "noopener noreferrer";
                dialog.id = "videoDialog";
                title.id = "videoModalTitle";
                dialog.setAttribute("aria-labelledby", title.id);
                close.type = "button";
                close.setAttribute("aria-label", "Закрыть видео");
                close.addEventListener("click", () => this.stopVideo());
                dialog.addEventListener("cancel", e => {
                    e.preventDefault();
                    e.stopPropagation();
                    this.stopVideo();
                });
                dialog.addEventListener("close", () => {
                    if (!dialog.open) {
                        media.replaceChildren();
                        this.activePlayer = null;
                    }
                });
                dialog.addEventListener("click", e => {
                    e.stopPropagation();
                    if (e.target === dialog) this.stopVideo();
                });
                info.append(title, channel);
                panel.append(media, info);
                dialog.append(close, panel);
                document.getElementById("atlasStage").append(dialog);
                Object.assign(this, {
                    playerDialog: dialog,
                    playerMedia: media,
                    playerTitle: title,
                    playerChannel: channel,
                    playerChannelName: channelName,
                    playerAvatar: avatar
                });
            }
            this.playerTitle.textContent = video.title;
            this.playerChannelName.textContent = video.channel;
            this.playerAvatar.dataset.channel = video.channelId;
            this.setAvatar(this.playerAvatar);
            this.ensureAvatars();
            this.playerChannel.href = "https://scitopus.com/channels/" + video.channelId;
            const iframe = el("iframe");
            iframe.src = "https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&playsinline=1&rel=0";
            iframe.title = video.title;
            iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
            iframe.allowFullscreen = true;
            iframe.referrerPolicy = "strict-origin-when-cross-origin";
            this.playerMedia.replaceChildren(iframe);
            this.activePlayer = {
                preview: preview
            };
            this.playerDialog.showModal();
            this.playerDialog.querySelector("button").focus({
                preventScroll: true
            });
        }
        label(key) {
            const count = this.count(key);
            return count === null ? this.failed ? "Видеотека недоступна" : "Видео загружаются…" : count + " видео";
        }
        decorateTile(tile, key) {
            let badge = tile.querySelector(".mission-video-count");
            if (!badge) {
                badge = el("span", "mission-video-count");
                tile.append(badge);
            }
            badge.textContent = this.label(key);
            badge.dataset.count = String(this.count(key) ?? "");
            if (!tile.dataset.videoBaseLabel) tile.dataset.videoBaseLabel = tile.getAttribute("aria-label") || "";
            if (this.count(key) !== null) tile.setAttribute("aria-label", tile.dataset.videoBaseLabel + ". " + this.label(key));
        }
        mount(container, key) {
            this.clearMedia();
            const section = el("section", "detail-videos");
            section.dataset.entity = key;
            section.setAttribute("aria-label", "Видео по теме");
            container.append(section);
            this.mounts.clear();
            this.mounts.set(section, key);
            this.renderSection(section, key);
            this.ensureAvatars();
            return section;
        }
        renderSection(section, key) {
            this.disconnectLists();
            this.stopVideo();
            section.replaceChildren();
            if (!this.data) {
                section.append(el("p", "video-note", this.failed ? "Видеотека недоступна" : "Загружаем видео…"));
                return;
            }
            const rows = this.data.matches[key] || [];
            section.append(el("h3", "detail-heading", rows.length + " видео"));
            if (!rows.length) section.append(el("p", "video-empty", "В этом каталоге пока нет видео по теме."));
            this.appendList(section, rows);
            if (key.startsWith("m:")) {
                const programme = family(key.slice(2)), related = programme && this.data.matches["x:" + programme + "-program"];
                if (related?.length) {
                    const own = new Set(rows.map(r => r.id)), other = related.filter(r => !own.has(r.id));
                    if (other.length) {
                        const details = el("details", "related-videos"), summary = el("summary", null, "Ещё по программе · " + other.length);
                        details.append(summary);
                        details.addEventListener("toggle", () => {
                            if (details.open && !details.dataset.loaded) {
                                details.dataset.loaded = "true";
                                this.appendList(details, other);
                            }
                        });
                        section.append(details);
                    }
                }
            }
        }
        orderedRows(rows) {
            const partner = row => this.channelById?.get(this.data.videos[row.id]?.channelId)?.isPartner === true;
            const time = row => Date.parse(this.data.videos[row.id]?.publishedAt) || 0;
            return [ ...rows ].sort((a, b) => Number(partner(b)) - Number(partner(a)) || time(b) - time(a) || a.id.localeCompare(b.id));
        }
        appendList(section, rows) {
            if (!rows.length) return;
            rows = this.orderedRows(rows);
            const list = el("div", "video-list");
            section.append(list);
            let shown = 0;
            const more = el("button", "video-more");
            more.type = "button";
            let observer;
            const append = () => {
                const end = Math.min(shown + 8, rows.length), fragment = document.createDocumentFragment();
                for (const row of rows.slice(shown, end)) {
                    const video = this.data.videos[row.id];
                    if (video) fragment.append(this.videoItem(video));
                }
                list.append(fragment);
                shown = end;
                more.hidden = shown >= rows.length;
                more.textContent = "Показать ещё · " + (rows.length - shown);
                list.dataset.loaded = String(shown);
                list.dataset.total = String(rows.length);
                if (more.hidden && observer) {
                    observer.disconnect();
                    this.observers.delete(observer);
                }
            };
            more.addEventListener("click", append);
            section.append(more);
            append();
            if (!more.hidden && typeof IntersectionObserver !== "undefined") {
                observer = new IntersectionObserver(entries => {
                    if (entries.some(e => e.isIntersecting) && section.isConnected) append();
                }, {
                    root: document.getElementById("detailContent"),
                    rootMargin: "350px 0px"
                });
                this.observers.add(observer);
                observer.observe(more);
            }
        }
        videoItem(video) {
            const article = el("article", "video-item"), media = el("div", "video-media"), preview = el("button", "video-preview");
            article.dataset.channel = video.channelId;
            article.dataset.published = video.publishedAt;
            article.dataset.partner = String(this.channelById?.get(video.channelId)?.isPartner === true);
            preview.type = "button";
            preview.setAttribute("aria-label", "Воспроизвести: " + video.title);
            const image = el("img");
            image.draggable = false;
            image.src = "https://i.ytimg.com/vi/" + video.id + "/hqdefault.jpg";
            image.alt = "";
            image.loading = "lazy";
            image.decoding = "async";
            image.width = 480;
            image.height = 360;
            const symbol = el("span", "video-play-icon");
            symbol.setAttribute("aria-hidden", "true");
            symbol.innerHTML = '<svg viewBox="0 0 68 48"><path fill="#f03" d="M66.5 7.5a8.5 8.5 0 0 0-6-6C55.2 0 34 0 34 0S12.8 0 7.5 1.5a8.5 8.5 0 0 0-6 6C0 12.8 0 24 0 24s0 11.2 1.5 16.5a8.5 8.5 0 0 0 6 6C12.8 48 34 48 34 48s21.2 0 26.5-1.5a8.5 8.5 0 0 0 6-6C68 35.2 68 24 68 24s0-11.2-1.5-16.5Z"/><path fill="#fff" d="M45 24 27 14v20Z"/></svg>';
            preview.append(image, symbol);
            media.append(preview);
            preview.addEventListener("click", () => this.openVideo(video, preview));
            const info = el("div", "video-info"), heading = el("h4", null, video.title), byline = el("div", "video-byline"), channel = el("a", "video-channel-link"), avatar = el("img", "video-avatar");
            channel.href = "https://scitopus.com/channels/" + video.channelId;
            channel.target = "_blank";
            channel.rel = "noopener noreferrer";
            avatar.alt = "";
            avatar.draggable = false;
            avatar.width = 28;
            avatar.height = 28;
            avatar.loading = "lazy";
            avatar.decoding = "async";
            avatar.referrerPolicy = "no-referrer";
            avatar.dataset.channel = video.channelId;
            this.setAvatar(avatar);
            avatar.addEventListener("error", () => {
                avatar.hidden = true;
            });
            channel.append(avatar, el("span", null, video.channel));
            byline.append(channel);
            if (this.channelById?.get(video.channelId)?.isPartner === true) byline.append(el("span", "video-partner", "Партнёр"));
            info.append(heading, byline);
            article.append(media, info);
            return article;
        }
        setAvatar(image) {
            const url = this.avatars[image.dataset.channel]?.avatarUrl;
            if (/^https:\/\/(?:yt3\.googleusercontent\.com|yt3\.ggpht\.com)\//.test(url || "")) {
                if (image.src !== url) image.src = url;
                image.hidden = false;
            } else image.hidden = true;
        }
        ensureAvatars() {
            if (this.avatarPromise) return this.avatarPromise;
            this.avatarPromise = (async () => {
                for (const url of window.ATLAS_CHANNEL_AVATARS ? [ "channel-avatars.json" ] : [ "assets/channel-avatars.json", "channel-avatars.json" ]) {
                    try {
                        const r = await fetch(url, {
                            signal: AbortSignal.timeout(1e4)
                        });
                        if (r.ok) {
                            Object.assign(this.avatars, (await r.json()).channels || {});
                            for (const image of document.querySelectorAll(".video-avatar")) this.setAvatar(image);
                        }
                    } catch {}
                }
            })();
            return this.avatarPromise;
        }
        setExtras(checked) {
            const check = document.getElementById("showVideoObjects"), grid = document.getElementById("extraObjectGrid");
            if (!check || !grid) return;
            check.checked = checked;
            grid.hidden = !checked;
            document.getElementById("videoObjects").hidden = !checked;
            this.onMapToggle?.(checked);
        }
        renderObjects() {
            const root = document.getElementById("videoObjects"), controls = document.getElementById("videoObjectsControls"), help = document.getElementById("extraObjectsHelp");
            if (!root || !controls) return;
            const objects = this.data.entities.filter(e => e.extra && e.count > 0), mapped = new Set((window.ATLAS_EXTRA_MAP?.bodies || []).map(b => b.key));
            root.hidden = true;
            root.className = "video-objects";
            root.replaceChildren();
            controls.hidden = false;
            controls.replaceChildren();
            const label = el("label", "extra-objects-toggle"), check = el("input");
            check.type = "checkbox";
            check.id = "showVideoObjects";
            check.setAttribute("aria-controls", "extraObjectGrid");
            label.append(check, el("span", null, "Другие объекты и программы с видео · " + objects.length));
            controls.append(label);
            if (help) {
                help.textContent = "Объекты появятся на карте; программы выделяют известные маршруты или область работы. Это отдельные темы — число миссий не меняется.";
                help.hidden = false;
            }
            const grid = el("div", "extra-object-grid");
            grid.id = "extraObjectGrid";
            grid.hidden = true;
            root.append(grid);
            check.addEventListener("change", () => {
                this.setExtras(check.checked);
                if (check.checked && !grid.childElementCount) {
                    const fragment = document.createDocumentFragment();
                    for (const object of objects) {
                        const button = el("button", "extra-object");
                        button.type = "button";
                        button.dataset.entity = object.key;
                        button.append(el("small", null, object.kind + (mapped.has(object.key) ? " · на карте" : "")), el("strong", null, object.name), el("span", null, object.count + " видео"));
                        button.addEventListener("click", () => this.onSelect?.(object));
                        fragment.append(button);
                    }
                    grid.append(fragment);
                }
            });
        }
        about() {
            const root = document.querySelector(".about-content");
            if (!root) return;
            const meta = this.data.meta;
            root.append(el("h3", null, "Видеотека"), el("p", null, "Каналов в списке: " + meta.channelCount + ". Поиск по названиям и доступным описаниям выполнен для " + meta.eligibleVideos + " ролика. " + meta.coverageNote));
            for (const section of meta.sourceSections || []) root.append(el("p", null, "«" + section.name + "»: " + section.channelCount + " " + (section.channelCount === 34 ? "канала" : "каналов") + ". Каталог: " + date(section.catalogueReadAt) + ". Список каналов: " + date(section.rosterReadAt) + ". Описания: " + date(section.descriptionFetchedMin) + " — " + date(section.descriptionFetchedMax) + "."));
            if (meta.physicsAddedVideos) root.append(el("p", null, "Из раздела «Физика» добавлен " + meta.physicsAddedVideos + " ролик по " + meta.physicsCoveredEntities + " темам атласа. Доступность этих роликов на YouTube проверена " + date(meta.physicsReviewAt) + "."));
            if (meta.generalAddedVideos) root.append(el("p", null, "Из раздела «Общенаучные и познавательные каналы» добавлено " + meta.generalAddedVideos + " видео по " + meta.generalCoveredEntities + " темам атласа: планеты и их спутники, Солнце, малые тела, аппараты, орбитальные станции и космические телескопы. Доступность, язык и возможность встраивания этих роликов проверены " + date(meta.generalReviewAt) + "."));
            root.append(el("p", null, meta.matchPolicy), el("p", null, "Сначала показаны ролики каналов-партнёров SciTopus, затем остальных каналов. В каждой группе — новые публикации первыми. Партнёрские отметки: " + date(meta.partnerStatusReadAt) + "."), el("p", null, "Превью и аватарки загружаются с YouTube. Адреса аватарок обновляются из публичных метаданных каталога SciTopus; сами изображения здесь не хранятся. Дополнительные отметки показывают принадлежность к планете или области, а не текущее положение. Околоземные аппараты разных эпох размещены у единственной Земли, включая уже завершённые миссии. Малые тела распределены по областям; это не эфемериды и не их сегодняшнее взаимное расположение. Семейства аппаратов и программы выделяют существующие маршруты без выдуманной общей траектории."));
        }
    }
    window.AtlasVideos = AtlasVideos;
})();