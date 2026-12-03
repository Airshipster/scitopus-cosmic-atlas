(() => {
    "use strict";
    const I = window.ATLAS_I18N || {
        lang: "ru",
        text: v => String(v)
    }, tr = I.text;
    class AtlasTimelineAudio {
        constructor(button) {
            this.button = button;
            this.context = null;
            this.voices = new Set;
            this.sequence = 0;
            this.enabled = true;
            this.lastCue = -Infinity;
            try {
                this.enabled = window.sessionStorage?.getItem("scitopus.cosmic-atlas.sound.v1") !== "0";
            } catch {}
            if (button) {
                button.disabled = !(window.AudioContext || window.webkitAudioContext);
                button.addEventListener("click", () => {
                    this.setEnabled(!this.enabled);
                    if (this.enabled) this.unlock();
                });
            }
            document.addEventListener("visibilitychange", () => {
                if (document.hidden) {
                    this.cancel();
                    try {
                        this.context?.suspend().catch(() => {});
                    } catch {}
                } else if (this.context) this.unlock(false);
            });
            this.controls();
        }
        controls() {
            const b = this.button;
            if (!b) return;
            const label = tr(b.disabled ? "Звуковые эффекты недоступны в этом браузере" : this.enabled ? "Выключить звуковые эффекты" : "Включить звуковые эффекты");
            b.setAttribute("aria-pressed", String(this.enabled));
            b.setAttribute("aria-label", label);
            b.title = label;
            b.classList.toggle("is-muted", !this.enabled);
        }
        setEnabled(enabled) {
            this.enabled = enabled;
            this.cancel();
            try {
                window.sessionStorage?.setItem("scitopus.cosmic-atlas.sound.v1", enabled ? "1" : "0");
            } catch {}
            this.controls();
        }
        cancel() {
            this.sequence++;
            this.stopVoices();
        }
        stopVoices() {
            if (!this.context) return;
            const now = this.context.currentTime;
            for (const voice of this.voices) {
                if (voice.stopped) continue;
                voice.stopped = true;
                try {
                    const gain = voice.gain.gain;
                    if (gain.cancelAndHoldAtTime) gain.cancelAndHoldAtTime(now); else {
                        gain.cancelScheduledValues(now);
                        gain.setValueAtTime(gain.value, now);
                    }
                    gain.linearRampToValueAtTime(0, now + .012);
                    voice.oscillator.stop(now + .016);
                } catch {}
                if (this.context.state !== "running") voice.dispose();
            }
        }
        async prepare() {
            if (this.buffer) return this.buffer;
            if (this.preparing) return this.preparing;
            const pending = (async () => {
                const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext, offline = new Offline(1, 11040, 48e3);
                const pattern = [ [ 0, .21, 130, 390, .07, "triangle" ], [ .015, .15, 520, 1040, .025, "sine" ] ];
                for (const [delay, duration, from, to, level, type] of pattern) {
                    const oscillator = offline.createOscillator(), gain = offline.createGain();
                    oscillator.type = type;
                    oscillator.frequency.setValueAtTime(from, delay);
                    oscillator.frequency.exponentialRampToValueAtTime(to, delay + duration);
                    gain.gain.setValueAtTime(1e-4, delay);
                    gain.gain.exponentialRampToValueAtTime(level, delay + .008);
                    gain.gain.exponentialRampToValueAtTime(1e-4, delay + duration);
                    oscillator.connect(gain);
                    gain.connect(offline.destination);
                    oscillator.start(delay);
                    oscillator.stop(delay + duration + .01);
                }
                const buffer = await offline.startRendering();
                let peak = 0;
                for (const sample of buffer.getChannelData(0)) peak = Math.max(peak, Math.abs(sample));
                this.buffer = buffer;
                this.level = peak ? .24 * .35 / peak : 0;
                return buffer;
            })();
            this.preparing = pending;
            try {
                return await pending;
            } finally {
                if (this.preparing === pending) this.preparing = null;
            }
        }
        schedule(context, kind, at = context.currentTime + .006) {
            if (kind !== "launch" || !this.buffer) return;
            const oscillator = context.createBufferSource(), gain = context.createGain(), end = at + this.buffer.duration, voice = {
                oscillator: oscillator,
                gain: gain
            };
            oscillator.buffer = this.buffer;
            gain.gain.setValueAtTime(0, at);
            gain.gain.linearRampToValueAtTime(this.level, at + .005);
            gain.gain.setValueAtTime(this.level, Math.max(at + .005, end - .025));
            gain.gain.linearRampToValueAtTime(0, end);
            oscillator.connect(gain);
            gain.connect(context.destination);
            this.voices.add(voice);
            let disposed = false;
            voice.dispose = () => {
                if (disposed) return;
                disposed = true;
                oscillator.disconnect();
                gain.disconnect();
                this.voices.delete(voice);
            };
            oscillator.onended = voice.dispose;
            oscillator.start(at);
            oscillator.stop(end + .012);
        }
        async unlock(userGesture = true) {
            const sequence = this.sequence;
            if (!this.enabled || document.hidden) return false;
            try {
                let context = this.context;
                if (!context || context.state === "closed") {
                    const Audio = window.AudioContext || window.webkitAudioContext;
                    if (!Audio || !userGesture) return false;
                    context = this.context = new Audio({
                        latencyHint: "interactive"
                    });
                }
                if (context.state !== "running") {
                    if (!userGesture) return false;
                    await context.resume();
                }
                if (sequence !== this.sequence || !this.enabled || document.hidden || context.state !== "running") return false;
                if (!this.buffer) await this.prepare();
                if (sequence !== this.sequence || !this.enabled || document.hidden || context.state !== "running") return false;
                return true;
            } catch {
                return false;
            }
        }
        emit(kind) {
            const context = this.context;
            if (!this.enabled || document.hidden || context?.state !== "running" || !this.buffer || this.voices.size || context.currentTime - this.lastCue < .18) return false;
            if (kind !== "launch") return false;
            this.lastCue = context.currentTime;
            try {
                this.schedule(context, kind);
                return true;
            } catch {
                return false;
            }
        }
    }
    class AtlasPlayback {
        constructor(options) {
            Object.assign(this, options);
            this.T = window.ATLAS_TIMELINE;
            this.limits = this.T.bounds(this.missions, this.now);
            this.mode = this.state.playMode || "overview";
            this.speed = this.state.speed || .5;
            this.time = this.mode === "history" ? this.now : 0;
            this.full = this.mode === "overview";
            this.playing = false;
            this.raf = 0;
            this.last = null;
            this.onScreen = true;
            this.lastUi = 0;
            this.holds = new Set;
            this.holdTimers = new Map;
            this.dateFormat = new Intl.DateTimeFormat(I.lang, {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC"
            });
            this.reduced = matchMedia("(prefers-reduced-motion: reduce)");
            this.audio = this.audio || new AtlasTimelineAudio(this.$("timelineSound"));
            this.$("playMap").addEventListener("click", () => {
                this.toggle();
                if (this.playing && !this.full) this.audio.unlock();
            });
            this.$("playTimeline").addEventListener("click", () => {
                if (this.mode === "overview") {
                    this.mode = "history";
                    this.state.playMode = "history";
                    this.restart();
                } else this.toggle();
                if (this.playing) this.audio.unlock();
            });
            this.$("stopTimeline").addEventListener("click", () => this.stop());
            this.$("playMode").addEventListener("change", e => {
                this.mode = e.target.value;
                this.state.playMode = this.mode;
                this.restart();
                if (!this.full) this.audio.unlock();
            });
            this.$("playSpeed").addEventListener("change", e => this.setSpeed(Number(e.target.value)));
            const range = this.$("year");
            this.scrubbing = false;
            this.seekFrame = 0;
            this.pendingSeek = null;
            range.addEventListener("input", e => this.queueSeek(Number(e.target.value)));
            range.addEventListener("pointerdown", () => {
                range.classList.add("pointer-focus");
                this.scrubbing = true;
                this.sync();
            });
            for (const name of [ "pointerup", "pointercancel" ]) document.addEventListener(name, () => this.finishScrub());
            range.addEventListener("blur", () => this.finishScrub());
            document.addEventListener("keydown", () => range.classList.remove("pointer-focus"));
            range.addEventListener("keydown", e => {
                const min = Number(range.min), max = Number(range.max), step = (max - min) / 1e3 * (e.shiftKey ? 10 : 1), delta = {
                    ArrowLeft: -step,
                    ArrowDown: -step,
                    ArrowRight: step,
                    ArrowUp: step,
                    PageDown: -(max - min) / 10,
                    PageUp: (max - min) / 10
                }[e.key];
                if (e.key === "Home" || e.key === "End" || delta !== undefined) {
                    e.preventDefault();
                    this.queueSeek(e.key === "Home" ? min : e.key === "End" ? max : Math.max(min, Math.min(max, Number(range.value) + delta)));
                }
            });
            this.$("includePlans").addEventListener("change", e => this.plans(e.target.checked));
            this.$("currentYearMarker").addEventListener("click", () => {
                this.mode = "history";
                this.state.playMode = "history";
                this.seek(this.timeSlider(this.now));
            });
            document.addEventListener("visibilitychange", () => this.sync());
            new IntersectionObserver(([entry]) => {
                this.onScreen = entry.isIntersecting;
                this.sync();
            }, {
                threshold: 0
            }).observe(this.frameElement);
            this.controls();
        }
        getClock() {
            return {
                mode: this.mode === "overview" ? "together" : this.mode,
                presentation: this.mode,
                time: this.time,
                full: this.full,
                playing: this.playing,
                animating: this.playing && !this.scrubbing && !this.holds.size && !document.hidden && this.onScreen
            };
        }
        setSpeed(speed) {
            this.speed = speed;
            this.state.speed = speed;
            this.persist();
            this.controls();
            this.onChange?.();
        }
        hold(reason, paint = true) {
            if (this.holds.has(reason)) return;
            this.holds.add(reason);
            this.frameElement.dataset.motionSuspended = "true";
            this.sync();
            if (paint) this.getRenderer()?.paint?.();
        }
        release(reason) {
            if (!this.holds.delete(reason)) return;
            this.frameElement.dataset.motionSuspended = String(Boolean(this.holds.size));
            this.sync();
        }
        holdFor(reason, delay = (reason === "camera" ? 3e3 : 180)) {
            const timer = this.holdTimers.get(reason);
            if (timer !== undefined) clearTimeout(timer);
            this.hold(reason, reason !== "camera");
            this.holdTimers.set(reason, setTimeout(() => {
                this.holdTimers.delete(reason);
                this.release(reason);
            }, delay));
        }
        maxYear() {
            return this.state.includePlans ? this.limits.planYear : this.limits.currentYear;
        }
        historyEnd() {
            return this.state.includePlans ? Date.UTC(this.maxYear() + 1, 0, 1) - 1 : this.now;
        }
        sliderTime(value) {
            const start = Date.UTC(this.limits.minYear, 0, 1), fraction = Math.max(0, Math.min(1, (value - this.limits.minYear) / (this.maxYear() - this.limits.minYear || 1)));
            return start + fraction * (this.historyEnd() - start);
        }
        timeSlider(time) {
            const start = Date.UTC(this.limits.minYear, 0, 1);
            return this.limits.minYear + Math.max(0, Math.min(1, (time - start) / (this.historyEnd() - start || 1))) * (this.maxYear() - this.limits.minYear);
        }
        prepareTracks() {
            const routes = this.getRenderer()?.routes || [];
            if (this.trackSource === routes) return;
            this.trackSource = routes;
            this.ends = [ this.T.YEAR, this.T.YEAR ];
            this.cueTracks = {
                history: [],
                together: []
            };
            for (const e of routes) {
                const t = e.track;
                if (!t.timed) continue;
                const planned = this.missionById.get(e.id)?.outcome === "planned", duration = t.endTime - t.launch;
                this.ends[1] = Math.max(this.ends[1], duration);
                if (!planned) this.ends[0] = Math.max(this.ends[0], duration);
                for (const cue of t.cues || []) {
                    if (cue.kind !== "launch" || cue.time !== t.launch || cue.length !== 0) continue;
                    const row = {
                        ...cue,
                        id: e.id
                    };
                    this.cueTracks.history.push(row);
                    this.cueTracks.together.push({
                        ...row,
                        time: cue.time - t.launch
                    });
                }
            }
            for (const events of Object.values(this.cueTracks)) events.sort((a, b) => a.time - b.time);
        }
        motionSound(from, to) {
            if (this.full || to < from || !this.audio.enabled) return;
            this.prepareTracks();
            const events = this.cueTracks[this.mode], visible = this.getVisible(), box = this.getRenderer()?.getBox?.();
            let lo = 0, hi = events.length;
            while (lo < hi) {
                const mid = lo + hi >> 1;
                if (events[mid].time < from || !this.soundAtStart && events[mid].time === from) lo = mid + 1; else hi = mid;
            }
            let cue = null;
            for (let i = lo; i < events.length && events[i].time <= to; i++) {
                const e = events[i];
                if (!visible.some(m => m.id === e.id)) continue;
                if (box && e.point && (e.point.x < box.x || e.point.x > box.x + box.w || e.point.y < box.y || e.point.y > box.y + box.h)) continue;
                cue = e;
            }
            this.soundAtStart = false;
            if (cue) this.audio.emit(cue.kind);
        }
        end() {
            if (this.mode === "history") return this.historyEnd();
            this.prepareTracks();
            return this.ends[Number(Boolean(this.state.includePlans))];
        }
        controls() {
            const $ = this.$, year = this.limits.currentYear, max = this.maxYear(), range = $("year"), calendar = this.mode !== "together";
            range.min = calendar ? this.limits.minYear : 0;
            range.max = calendar ? max : this.end() / this.T.YEAR;
            range.step = "any";
            range.setAttribute("aria-label", tr(calendar ? "Показывать запуски до выбранного года" : "Время после общего старта миссий, в годах"));
            $("timeLabel").textContent = tr(calendar ? "Запуски до" : "После старта");
            $("playMode").value = this.mode;
            $("playSpeed").value = String(this.speed);
            const displayYear = calendar ? this.state.year : this.time / this.T.YEAR;
            if (!this.scrubbing) range.value = String(calendar ? this.full ? max : this.timeSlider(this.time) : displayYear);
            const value = calendar ? String(displayYear) : displayYear.toFixed(1) + tr(" г.");
            $("yearValue").value = value;
            $("yearValue").textContent = value;
            $("playbackDate").hidden = this.full;
            $("playbackDate").textContent = this.full ? "" : this.mode === "history" ? this.dateFormat.format(new Date(this.time)) : tr("Прошло ") + displayYear.toFixed(1) + tr(" г. после старта");
            $("playbackStatus").textContent = tr(this.playing ? this.full ? "Обзор" : "Воспроизводится" : this.full ? "Обзор · Пауза" : "Пауза");
            for (const id of [ "playMap", "playTimeline" ]) {
                const button = $(id), active = this.playing && (id === "playMap" || !this.full), label = tr(id === "playTimeline" ? active ? "Приостановить историю" : "Воспроизвести историю" : active ? "Приостановить анимацию" : "Воспроизвести анимацию");
                button.classList.toggle("is-playing", active);
                button.setAttribute("aria-label", label);
                button.setAttribute("aria-pressed", String(active));
                button.title = label;
                const text = button.querySelector(".play-caption");
                if (text) text.textContent = tr(active ? "Приостановить" : "Воспроизвести");
            }
            $("stopTimeline").hidden = this.full;
            $("stopTimeline").title = tr("Остановить демонстрацию");
            $("stopTimeline").setAttribute("aria-label", tr("Остановить демонстрацию"));
            const marker = $("currentYearMarker");
            marker.hidden = !calendar;
            marker.textContent = year + tr(" · сейчас");
            marker.style.left = (this.timeSlider(this.now) - this.limits.minYear) / (max - this.limits.minYear || 1) * 100 + "%";
            marker.setAttribute("aria-label", tr("Перейти к текущему году: ") + year);
            const ticks = $("yearTicks"), tickKey = [ calendar, range.min, range.max ].join("|");
            if (ticks.dataset.key !== tickKey) {
                ticks.dataset.key = tickKey;
                ticks.replaceChildren();
                const min = Number(range.min), last = Number(range.max), values = calendar ? [ min, ...Array.from({
                    length: Math.max(0, Math.floor((last - 1960) / 10) + 1)
                }, (_, i) => 1960 + i * 10).filter(v => v > min && v < last), last ] : [ 0, last * .25, last * .5, last * .75, last ];
                for (const value of values) {
                    const span = document.createElement("span");
                    span.textContent = calendar ? value : Math.round(value) + tr(" г.");
                    const position = calendar && value !== last ? this.timeSlider(Date.UTC(value, 0, 1)) : value;
                    span.style.left = (position - min) / (last - min || 1) * 100 + "%";
                    ticks.append(span);
                }
            }
            this.frameElement.dataset.playing = String(this.playing);
            this.frameElement.dataset.playMode = this.mode;
            this.frameElement.dataset.fullRoutes = String(this.full);
            this.frameElement.dataset.playbackDate = this.mode === "history" ? new Date(this.time).toISOString() : String(this.time / this.T.YEAR);
        }
        start() {
            this.mode = "overview";
            this.state.playMode = "overview";
            this.full = true;
            this.time = 0;
            this.state.year = this.maxYear();
            this.playing = !this.reduced.matches;
            this.update();
            this.controls();
            this.sync();
        }
        restart() {
            this.cancelSeek();
            this.audio.cancel();
            this.soundAtStart = true;
            this.mode = this.state.playMode || this.mode;
            this.full = this.mode === "overview";
            if (this.mode === "history") {
                const filtered = this.state.query || this.state.object !== "all" || this.state.destination !== "all" || this.state.agency !== "all" || this.state.outcome !== "all", visible = this.getVisible();
                const launches = visible.map(m => this.T.dateValue(m.launchDate)?.time).filter(Number.isFinite);
                this.time = filtered && launches.length ? Math.min(...launches) : Date.UTC(this.limits.minYear, 0, 1);
                this.state.year = new Date(this.time).getUTCFullYear();
            } else {
                this.time = 0;
                this.state.year = this.maxYear();
            }
            this.playing = true;
            this.last = null;
            this.update();
            this.controls();
            this.getRenderer()?.invalidate();
            this.sync();
        }
        toggle() {
            if (this.playing) {
                this.pause();
                return;
            }
            if (this.time >= this.end()) this.restart(); else {
                this.playing = true;
                this.last = null;
                this.controls();
                this.sync();
            }
        }
        pause() {
            this.playing = false;
            this.sync();
            this.controls();
            this.getRenderer()?.paint?.();
        }
        stop() {
            this.cancelSeek();
            this.audio.cancel();
            this.soundAtStart = false;
            this.mode = "overview";
            this.state.playMode = "overview";
            this.full = true;
            this.time = 0;
            this.state.year = this.maxYear();
            this.last = null;
            this.update();
            this.controls();
            this.getRenderer()?.paint?.();
            this.sync();
        }
        explore() {
            this.cancelSeek();
            this.audio.cancel();
            this.soundAtStart = false;
            const wasOverview = this.mode === "overview";
            this.mode = "overview";
            this.state.playMode = "overview";
            this.full = true;
            this.state.year = this.maxYear();
            if (!wasOverview) this.time = 0;
            this.last = null;
            this.controls();
            this.sync();
        }
        reset() {
            this.cancelSeek();
            this.audio.cancel();
            this.soundAtStart = false;
            this.last = null;
            this.mode = "overview";
            this.state.playMode = "overview";
            this.full = true;
            this.time = 0;
            this.state.year = this.limits.currentYear;
            this.controls();
            this.sync();
        }
        cancelSeek() {
            if (this.seekFrame) cancelAnimationFrame(this.seekFrame);
            this.seekFrame = 0;
            this.pendingSeek = null;
            this.scrubbing = false;
        }
        queueSeek(value) {
            this.pendingSeek = value;
            if (this.raf) cancelAnimationFrame(this.raf);
            this.raf = 0;
            if (!this.seekFrame) this.seekFrame = requestAnimationFrame(() => {
                this.seekFrame = 0;
                this.flushSeek();
            });
        }
        flushSeek() {
            if (this.pendingSeek === null) return;
            const value = this.pendingSeek;
            this.pendingSeek = null;
            this.seek(value);
        }
        finishScrub() {
            if (!this.scrubbing) return;
            if (this.seekFrame) cancelAnimationFrame(this.seekFrame);
            this.seekFrame = 0;
            this.flushSeek();
            this.scrubbing = false;
            this.controls();
            this.sync();
        }
        seek(value) {
            this.audio.cancel();
            this.soundAtStart = false;
            if (this.mode === "overview") {
                this.mode = "history";
                this.state.playMode = "history";
            }
            this.full = false;
            this.last = null;
            if (this.mode === "history") {
                this.time = this.sliderTime(value);
                this.state.year = new Date(this.time).getUTCFullYear();
            } else this.time = Math.max(0, Math.min(this.end(), value * this.T.YEAR));
            this.update();
            this.controls();
            const renderer = this.getRenderer();
            if (renderer?.paint) renderer.paint(); else renderer?.request();
            this.sync();
        }
        plans(checked) {
            this.state.includePlans = checked;
            this.$("includePlans").checked = checked;
            if (!checked && this.state.outcome === "planned") {
                this.state.outcome = "all";
                this.$("outcome").value = "all";
            }
            if (this.full || this.mode === "together") this.state.year = this.maxYear(); else {
                this.time = Math.min(this.time, this.end());
                this.state.year = new Date(this.time).getUTCFullYear();
            }
            if (this.time >= this.end() && this.playing) {
                this.time = this.mode === "history" ? Date.UTC(this.limits.minYear, 0, 1) : 0;
                this.last = null;
            }
            this.update();
            this.controls();
            this.getRenderer()?.invalidate();
        }
        sync() {
            if (this.raf) cancelAnimationFrame(this.raf);
            this.raf = 0;
            this.last = null;
            this.nextPaint = null;
            if (this.playing && !this.scrubbing && !this.holds.size && !document.hidden && this.onScreen) this.raf = requestAnimationFrame(t => this.tick(t)); else this.audio.cancel();
        }
        tick(now) {
            this.raf = 0;
            if (!this.playing || this.scrubbing || this.holds.size || document.hidden || !this.onScreen) {
                this.last = null;
                return;
            }
            const interval = 1e3 / 60;
            if (this.nextPaint != null && now < this.nextPaint - .5) {
                this.raf = requestAnimationFrame(t => this.tick(t));
                return;
            }
            this.nextPaint = now + interval - Math.max(0, now - (this.nextPaint ?? now)) % interval;
            const elapsed = this.last === null ? 0 : Math.min(100, Math.max(0, now - this.last));
            this.last = now;
            const start = this.mode === "history" ? Date.UTC(this.limits.minYear, 0, 1) : 0, end = this.end(), span = Math.max(1, end - start), next = this.time + elapsed / 1e3 * this.speed * this.T.YEAR;
            if (next >= end && !this.full) {
                if (this.onComplete) this.onComplete(); else {
                    this.reset();
                    this.update();
                }
                this.getRenderer()?.paint?.();
                return;
            }
            const previous = this.time;
            this.time = next >= end ? start + (next - end) % span : next;
            if (!this.full) this.$("year").value = String(this.mode === "history" ? this.timeSlider(this.time) : this.time / this.T.YEAR);
            if (this.mode === "history") {
                const year = new Date(this.time).getUTCFullYear();
                if (year !== this.state.year) {
                    this.state.year = year;
                    this.update();
                }
            }
            if (elapsed > 0) this.motionSound(previous, this.time);
            if (!this.full && now - this.lastUi > 100) {
                this.controls();
                this.lastUi = now;
            }
            const renderer = this.getRenderer();
            if (renderer?.paint) renderer.paint(); else renderer?.request();
            this.raf = requestAnimationFrame(t => this.tick(t));
        }
    }
    window.AtlasTimelineAudio = AtlasTimelineAudio;
    window.AtlasPlayback = AtlasPlayback;
})();