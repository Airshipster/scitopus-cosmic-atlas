(() => {
    "use strict";
    const vertex = `precision highp float;\n    attribute vec2 corner;attribute vec4 ends;attribute vec3 range;attribute vec2 meta;\n    uniform sampler2D styles;uniform sampler2D colors;uniform float rows;\n    uniform vec3 camera;uniform vec2 resolution;\n    varying vec2 local;varying float segmentLength;varying float halfWidth;\n    varying float dashStart;varying float dashKind;varying vec4 color;\n    void main(){\n      vec2 uv=vec2((meta.x+.5)/rows,.5);vec4 style=texture2D(styles,uv);\n      if(style.z<.0001||style.x<=range.x){gl_Position=vec4(2.,2.,0.,1.);return;}\n      color=texture2D(colors,uv);color.a=style.z;halfWidth=style.y*camera.z*.5;\n      float fraction=clamp((style.x-range.x)/max(.000001,range.y-range.x),0.,1.);\n      vec2 a=(ends.xy-camera.xy)*camera.z,b=(mix(ends.xy,ends.zw,fraction)-camera.xy)*camera.z;\n      vec2 delta=b-a;segmentLength=length(delta);vec2 tangent=delta/max(.00001,segmentLength),normal=vec2(-tangent.y,tangent.x);\n      float extent=halfWidth+1.25;local=vec2(mix(-extent,segmentLength+extent,corner.x),corner.y*extent);\n      vec2 point=a+tangent*local.x+normal*local.y;dashStart=range.z;dashKind=meta.y;\n      gl_Position=style.z>.0001&&style.x>range.x?vec4(point/resolution*vec2(2.,-2.)+vec2(-1.,1.),0.,1.):vec4(2.,2.,0.,1.);\n    }`;
    const fragment = `precision highp float;\n    uniform float scale;\n    varying vec2 local;varying float segmentLength;varying float halfWidth;\n    varying float dashStart;varying float dashKind;varying vec4 color;\n    void main(){\n      float cap=max(-local.x,max(local.x-segmentLength,0.));float distance=length(vec2(cap,local.y));\n      if(dashKind>.5){float period=dashKind>1.5?6.:8.,on=dashKind>1.5?2.:4.;float phase=mod(dashStart+clamp(local.x,0.,segmentLength)/scale,period);if(phase>on){float gap=min(phase-on,period-phase)*scale;distance=length(vec2(distance,gap));}}\n      float core=1.-smoothstep(max(0.,halfWidth-.5),halfWidth+.5,distance);\n      float alpha=core*color.a;gl_FragColor=vec4(color.rgb*alpha,alpha);\n    }`;
    const copyVertex = `attribute vec2 corner;uniform vec4 area;varying vec2 uv;void main(){uv=area.xy+vec2(corner.x,(corner.y+1.)*.5)*area.zw;gl_Position=vec4(corner.x*2.-1.,corner.y,0.,1.);}`;
    const copyFragment = `precision mediump float;uniform sampler2D image;uniform float opacity;varying vec2 uv;void main(){gl_FragColor=texture2D(image,uv)*opacity;}`;
    function metric(points) {
        let length = 0, dash = 0, previous = null;
        return {
            points: points.map(p => {
                if (previous && !p.move) {
                    const d = Math.hypot(p.x - previous.x, p.y - previous.y);
                    length += d;
                    dash += d;
                } else dash = 0;
                previous = p;
                return {
                    ...p,
                    length: length,
                    dash: dash
                };
            }),
            get length() {
                return length;
            }
        };
    }
    function fine(segment, timing) {
        if (!segment.ellipse) return timing.flatten(segment);
        const e = segment.ellipse, n = Math.max(8, Math.ceil(Math.abs(e.sweep) * Math.PI / 180 * Math.sqrt(Math.max(e.rx, e.ry) / .08))), points = [];
        for (let i = 0; i <= n; i++) {
            const a = (e.start + e.sweep * i / n) * Math.PI / 180;
            points.push({
                x: e.cx + e.rx * Math.cos(a),
                y: e.cy + e.ry * Math.sin(a),
                move: i === 0
            });
        }
        return points;
    }
    function primary(entry, timing) {
        const points = [];
        for (let i = 0; i < entry.r.segments.length; i++) {
            const old = entry.track.metric.points.filter(p => p.segment === i);
            if (!old.length) continue;
            const source = metric(fine(entry.r.segments[i], timing)), start = old[0].length, end = old.at(-1).length;
            for (const p of source.points) points.push({
                ...p,
                length: start + (source.length ? p.length / source.length : 0) * (end - start),
                future: Boolean(entry.r.segments[i].future)
            });
        }
        if (!points.length) return entry.track.metric;
        return {
            points: points,
            length: entry.track.metric.length
        };
    }
    function build(entries, timing) {
        const parts = [], segments = [], byId = new Map;
        function part(entry, kind, path, secondary = null) {
            const index = parts.length, row = {
                entry: entry,
                kind: kind,
                metric: path,
                secondary: secondary,
                index: index,
                offset: segments.length
            };
            parts.push(row);
            let previous = null, dash = 0;
            for (const p of path.points) {
                if (previous && !p.move) {
                    const distance = Math.hypot(p.x - previous.x, p.y - previous.y);
                    if (distance > 1e-7) {
                        if (Boolean(p.future) !== Boolean(previous.future)) dash = 0;
                        segments.push(previous.x, previous.y, p.x, p.y, previous.length, p.length, dash, index, p.future ? 1 : entry.r.failed ? 2 : 0);
                        dash += distance;
                    }
                } else dash = 0;
                previous = p;
            }
            row.end = segments.length;
            return row;
        }
        for (const entry of entries) {
            const full = [];
            for (const s of entry.r.segments) full.push(...fine(s, timing).map(p => ({
                ...p,
                future: Boolean(s.future)
            })));
            const row = {
                full: part(entry, "full", metric(full)),
                primary: part(entry, "primary", primary(entry, timing)),
                secondary: []
            };
            for (const s of entry.track.secondary) {
                const path = metric(fine(s, timing));
                row.secondary.push(part(entry, "secondary", path, s));
            }
            byId.set(entry.id, row);
        }
        return {
            parts: parts,
            byId: byId,
            segments: new Float32Array(segments)
        };
    }
    function signature(entries) {
        return JSON.stringify(entries.map(e => [ e.id, e.r.path, e.r.color, e.r.failed, e.track.metric.length.toFixed(3), e.track.secondary.map(s => [ s.kind, (s.metric?.length || 0).toFixed(3) ]) ]));
    }
    async function load(entries, timing) {
        try {
            const embedded = window.ATLAS_GPU_MESH;
            let metadata, compressed;
            if (embedded) {
                metadata = embedded.metadata;
                compressed = Uint8Array.from(atob(embedded.gzip), c => c.charCodeAt(0));
            } else {
                const [meta, buffer] = await Promise.all([ fetch("assets/gpu-route-mesh.json", {
                    cache: "no-cache"
                }).then(r => {
                    if (!r.ok) throw Error("Mesh metadata unavailable");
                    return r.json();
                }), fetch("assets/gpu-route-mesh.bin.gz", {
                    cache: "no-cache"
                }).then(r => {
                    if (!r.ok) throw Error("Mesh data unavailable");
                    return r.arrayBuffer();
                }) ]);
                metadata = meta;
                compressed = new Uint8Array(buffer);
            }
            const sha = async bytes => [ ...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)) ].map(b => b.toString(16).padStart(2, "0")).join("");
            if (metadata.schema !== 1 || metadata.geometrySha256 !== await sha((new TextEncoder).encode(signature(entries)))) throw Error("Mesh geometry changed");
            const bytes = await new Response(new Blob([ compressed ]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
            if (bytes.byteLength !== metadata.bytes || await sha(bytes) !== metadata.sha256 || metadata.format !== "delta-zigzag-u32-le" || metadata.quantization !== 256) throw Error("Mesh data changed");
            const lookup = new Map(entries.map(e => [ e.id, e ])), parts = metadata.parts.map(([id, kind, length, offset, end, secondary], index) => {
                const entry = lookup.get(id);
                if (!entry) throw Error("Unknown mesh mission");
                return {
                    entry: entry,
                    kind: kind,
                    metric: {
                        length: length
                    },
                    offset: offset,
                    end: end,
                    index: index,
                    secondary: secondary < 0 ? null : entry.track.secondary[secondary]
                };
            }), byId = new Map(entries.map(e => [ e.id, {
                secondary: []
            } ]));
            const encoded = new Uint32Array(bytes), segments = new Float32Array(encoded.length), previous = new Int32Array(9);
            for (let i = 0; i < encoded.length; i++) {
                const column = i % 9, u = encoded[i];
                previous[column] += u >>> 1 ^ -(u & 1);
                segments[i] = previous[column] / (column < 7 ? metadata.quantization : 1);
            }
            for (const part of parts) {
                const row = byId.get(part.entry.id);
                if (part.kind === "secondary") row.secondary.push(part); else row[part.kind] = part;
            }
            return {
                parts: parts,
                byId: byId,
                segments: segments,
                precompiled: true
            };
        } catch (error) {
            return {
                ...build(entries, timing),
                precompiled: false,
                loadError: error.message
            };
        }
    }
    class AtlasGpuRoutes {
        constructor(gl, entries, timing, mesh) {
            this.gl = gl;
            this.timing = timing;
            this.ready = false;
            try {
                const instanced = gl.getExtension("ANGLE_instanced_arrays");
                if (!instanced || !gl.getExtension("OES_texture_float") || gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 2) throw Error("Route buffers unavailable");
                this.instanced = instanced;
                this.previousBuffer = gl.getParameter(gl.ARRAY_BUFFER_BINDING);
                this.mesh = mesh || build(entries, timing);
                for (const part of this.mesh.parts) part.metric = {
                    length: part.metric.length
                };
                this.rows = 2 ** Math.ceil(Math.log2(Math.max(1, this.mesh.parts.length)));
                if (this.rows > gl.getParameter(gl.MAX_TEXTURE_SIZE)) throw Error("Route table too large");
                const shader = (type, source) => {
                    const s = gl.createShader(type);
                    gl.shaderSource(s, source);
                    gl.compileShader(s);
                    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
                    return s;
                };
                const program = (v, f) => {
                    const p = gl.createProgram(), vs = shader(gl.VERTEX_SHADER, v), fs = shader(gl.FRAGMENT_SHADER, f);
                    gl.attachShader(p, vs);
                    gl.attachShader(p, fs);
                    gl.linkProgram(p);
                    gl.deleteShader(vs);
                    gl.deleteShader(fs);
                    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error("Route program unavailable");
                    return p;
                };
                this.program = program(vertex, fragment);
                this.copyProgram = program(copyVertex, copyFragment);
                this.copyA = gl.getAttribLocation(this.copyProgram, "corner");
                this.copyU = gl.getUniformLocation(this.copyProgram, "image");
                this.copyOpacity = gl.getUniformLocation(this.copyProgram, "opacity");
                this.copyArea = gl.getUniformLocation(this.copyProgram, "area");
                this.u = Object.fromEntries([ "styles", "colors", "rows", "camera", "resolution", "scale" ].map(n => [ n, gl.getUniformLocation(this.program, n) ]));
                this.a = Object.fromEntries([ "corner", "ends", "range", "meta" ].map(n => [ n, gl.getAttribLocation(this.program, n) ]));
                this.quad = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([ 0, -1, 1, -1, 1, 1, 0, -1, 1, 1, 0, 1 ]), gl.STATIC_DRAW);
                this.geometry = gl.createBuffer();
                this.capacityBytes = 0;
                this.instanceCount = this.mesh.segments.length / 9;
                this.scratch = new Float32Array(this.mesh.segments.length);
                this.cacheFramebuffer = gl.createFramebuffer();
                this.cacheTexture = gl.createTexture();
                this.data = new Float32Array(this.rows * 4);
                const colors = new Uint8Array(this.rows * 4);
                for (const p of this.mesh.parts) {
                    const hex = p.entry.r.color.replace("#", "");
                    colors.set([ parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16), 255 ], p.index * 4);
                }
                this.styles = this.texture(1, gl.FLOAT, this.data);
                this.colors = this.texture(2, gl.UNSIGNED_BYTE, colors);
                this.restore();
                this.ready = true;
            } catch (error) {
                this.restore();
                this.error = error.message;
            }
        }
        texture(unit, type, data) {
            const gl = this.gl, texture = gl.createTexture();
            gl.activeTexture(gl.TEXTURE0 + unit);
            gl.bindTexture(gl.TEXTURE_2D, texture);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.rows, 1, 0, gl.RGBA, type, data);
            return texture;
        }
        restore() {
            const gl = this.gl;
            if (!gl) return;
            for (const location of Object.values(this.a || {})) {
                this.instanced?.vertexAttribDivisorANGLE(location, 0);
                gl.disableVertexAttribArray(location);
            }
            if (this.previousBuffer) {
                gl.bindBuffer(gl.ARRAY_BUFFER, this.previousBuffer);
                gl.enableVertexAttribArray(0);
                gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
            }
            gl.activeTexture(gl.TEXTURE0);
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            gl.disable(gl.SCISSOR_TEST);
        }
        dispose() {
            const gl = this.gl;
            this.ready = false;
            for (const buffer of [ this.quad, this.geometry ]) if (buffer) gl.deleteBuffer(buffer);
            for (const texture of [ this.styles, this.colors, this.cacheTexture ]) if (texture) gl.deleteTexture(texture);
            for (const p of [ this.program, this.copyProgram ]) if (p) gl.deleteProgram(p);
            if (this.cacheFramebuffer) gl.deleteFramebuffer(this.cacheFramebuffer);
        }
        warm(width, height, dpr) {
            if (!this.ready) return;
            const entry = this.mesh.parts[0]?.entry;
            if (!entry) return;
            this.draw([ entry ], new Map([ [ entry.id, {
                complete: true
            } ] ]), {
                full: true
            }, {
                x: 0,
                y: 0,
                w: 1998,
                h: height * 1998 / width
            }, width, height, dpr, {});
            this.cacheBox = null;
            this.cachedParts = null;
        }
        updateStyles(entries, positions, clock, highlight) {
            this.data.fill(0);
            this.completeParts = [];
            this.activeParts = [];
            this.selectedPart = null;
            const write = (part, length, line, alpha) => {
                const i = part.index * 4;
                this.data[i] = length;
                this.data[i + 1] = line * (this.strokeScale ?? 1);
                this.data[i + 2] = alpha;
                (part.kind === "full" ? this.completeParts : this.activeParts).push(part);
            };
            for (const e of entries) {
                const p = positions.get(e.id), parts = this.mesh.byId.get(e.id);
                if (!p || !parts) continue;
                const selected = highlight.id === e.id;
                if (clock.full || p.complete || !e.track.timed) {
                    write(parts.full, parts.full.metric.length, .78, 1);
                    if (selected) this.selectedPart = parts.full;
                } else if (p.visible) {
                    const alpha = highlight.id && !selected ? .15 : 1;
                    write(parts.primary, p.length, 1.6, alpha);
                    const when = clock.mode === "together" ? e.track.launch + clock.time : clock.time;
                    for (const part of parts.secondary) {
                        const progress = this.timing.secondaryPosition(part.secondary, when);
                        if (progress.visible) write(part, part.metric.length * progress.fraction, .78, alpha);
                    }
                }
            }
        }
        compact(parts, box, scale) {
            const source = this.mesh.segments, target = this.scratch;
            let size = 0;
            for (const part of parts) {
                const limit = this.data[part.index * 4], pad = this.data[part.index * 4 + 1] / 2 + 2 / scale;
                let run = -1;
                for (let i = part.offset; i < part.end; i += 9) {
                    const visible = source[i + 4] < limit && Math.max(source[i], source[i + 2]) + pad >= box.x && Math.min(source[i], source[i + 2]) - pad <= box.x + box.w && Math.max(source[i + 1], source[i + 3]) + pad >= box.y && Math.min(source[i + 1], source[i + 3]) - pad <= box.y + box.h;
                    if (visible) {
                        if (run < 0) run = i;
                    } else if (run >= 0) {
                        target.set(source.subarray(run, i), size);
                        size += i - run;
                        run = -1;
                    }
                }
                if (run >= 0) {
                    target.set(source.subarray(run, part.end), size);
                    size += part.end - run;
                }
            }
            return size;
        }
        batch(parts, box, width, height, dpr) {
            const gl = this.gl, scale = width / box.w, size = this.compact(parts, box, scale);
            if (!size) return;
            this.visibleInstances = size / 9;
            gl.useProgram(this.program);
            gl.activeTexture(gl.TEXTURE1);
            gl.bindTexture(gl.TEXTURE_2D, this.styles);
            gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.rows, 1, gl.RGBA, gl.FLOAT, this.data);
            gl.activeTexture(gl.TEXTURE2);
            gl.bindTexture(gl.TEXTURE_2D, this.colors);
            gl.uniform1i(this.u.styles, 1);
            gl.uniform1i(this.u.colors, 2);
            gl.uniform1f(this.u.rows, this.rows);
            gl.uniform3f(this.u.camera, box.x, box.y, scale);
            gl.uniform2f(this.u.resolution, width, height);
            gl.uniform1f(this.u.scale, scale);
            gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
            gl.enableVertexAttribArray(this.a.corner);
            gl.vertexAttribPointer(this.a.corner, 2, gl.FLOAT, false, 0, 0);
            this.instanced.vertexAttribDivisorANGLE(this.a.corner, 0);
            gl.bindBuffer(gl.ARRAY_BUFFER, this.geometry);
            if (this.capacityBytes < size * 4) {
                this.capacityBytes = Math.ceil(size * 4 / 1048576) * 1048576;
                gl.bufferData(gl.ARRAY_BUFFER, this.capacityBytes, gl.DYNAMIC_DRAW);
            }
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.scratch.subarray(0, size));
            for (const [name, size, offset] of [ [ "ends", 4, 0 ], [ "range", 3, 16 ], [ "meta", 2, 28 ] ]) {
                const a = this.a[name];
                gl.enableVertexAttribArray(a);
                gl.vertexAttribPointer(a, size, gl.FLOAT, false, 36, offset);
                this.instanced.vertexAttribDivisorANGLE(a, 1);
            }
            const left = Math.max(0, Math.floor(-box.x * scale)), right = Math.min(width, Math.ceil((2e3 - box.x) * scale)), top = Math.max(0, Math.floor(-box.y * scale)), bottom = Math.min(height, Math.ceil((875 - box.y) * scale));
            gl.enable(gl.SCISSOR_TEST);
            gl.scissor(left, height - bottom, Math.max(0, right - left), Math.max(0, bottom - top));
            this.instanced.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, size / 9);
            gl.disable(gl.SCISSOR_TEST);
        }
        draw(entries, positions, clock, box, width, height, dpr, highlight, strokeScale = 1) {
            if (!this.ready) return;
            const gl = this.gl;
            if (this.strokeScale !== strokeScale) this.cacheBox = null;
            this.strokeScale = strokeScale;
            this.updateStyles(entries, positions, clock, highlight);
            const scale = width / box.w, zooming = this.lastScale !== undefined && this.lastScale !== scale;
            this.lastScale = scale;
            if (zooming) {
                this.cacheBox = null;
                this.cachedParts = null;
                for (const p of this.completeParts) this.data[p.index * 4 + 2] = highlight.id ? .18 : 1;
                this.batch(this.completeParts, box, width, height, dpr);
                this.batch(this.activeParts, box, width, height, dpr);
                if (this.selectedPart) {
                    this.data[this.selectedPart.index * 4 + 1] = 1.6 * this.strokeScale;
                    this.data[this.selectedPart.index * 4 + 2] = 1;
                    this.batch([ this.selectedPart ], box, width, height, dpr);
                }
                this.restore();
                return;
            }
            const pad = .14, cw = Math.ceil(width * (1 + pad * 2)), ch = Math.ceil(height * (1 + pad * 2));
            let rebuild = false;
            if (this.cacheWidth !== cw || this.cacheHeight !== ch) {
                this.cacheWidth = cw;
                this.cacheHeight = ch;
                this.cacheBox = null;
                gl.activeTexture(gl.TEXTURE3);
                gl.bindTexture(gl.TEXTURE_2D, this.cacheTexture);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cw, ch, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
                gl.bindFramebuffer(gl.FRAMEBUFFER, this.cacheFramebuffer);
                gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.cacheTexture, 0);
                if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
                    this.ready = false;
                    this.restore();
                    return;
                }
            }
            if (!AtlasGpuRoutes.covers(this.cacheBox, box, scale)) {
                this.cacheBox = {
                    x: Math.floor((box.x - box.w * pad) * scale) / scale,
                    y: Math.floor((box.y - box.h * pad) * scale) / scale,
                    w: cw / scale,
                    h: ch / scale,
                    scale: scale
                };
                rebuild = true;
            }
            const ids = new Set(this.completeParts.map(p => p.index));
            if (this.cachedParts && [ ...this.cachedParts ].some(id => !ids.has(id))) rebuild = true;
            const additions = rebuild ? this.completeParts : this.completeParts.filter(p => !this.cachedParts?.has(p.index));
            if (rebuild || additions.length) {
                gl.bindFramebuffer(gl.FRAMEBUFFER, this.cacheFramebuffer);
                gl.viewport(0, 0, cw, ch);
                if (rebuild) {
                    gl.clearColor(0, 0, 0, 0);
                    gl.clear(gl.COLOR_BUFFER_BIT);
                    this.cacheBuilds = (this.cacheBuilds || 0) + 1;
                } else this.incrementalAdds = (this.incrementalAdds || 0) + additions.length;
                this.batch(additions, this.cacheBox, cw, ch, dpr);
                this.cachedParts = ids;
            }
            const a = this.cacheBox, dx = Math.round((box.x - a.x) * scale), dy = Math.round((box.y - a.y) * scale);
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            gl.viewport(0, 0, width, height);
            for (const a of Object.values(this.a)) {
                this.instanced.vertexAttribDivisorANGLE(a, 0);
                gl.disableVertexAttribArray(a);
            }
            gl.useProgram(this.copyProgram);
            gl.activeTexture(gl.TEXTURE3);
            gl.bindTexture(gl.TEXTURE_2D, this.cacheTexture);
            gl.uniform1i(this.copyU, 3);
            gl.uniform1f(this.copyOpacity, highlight.id ? .18 : 1);
            gl.uniform4f(this.copyArea, dx / cw, 1 - (dy + height) / ch, width / cw, height / ch);
            gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
            gl.enableVertexAttribArray(this.copyA);
            gl.vertexAttribPointer(this.copyA, 2, gl.FLOAT, false, 0, 0);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            this.batch(this.activeParts, box, width, height, dpr);
            if (this.selectedPart) {
                this.data[this.selectedPart.index * 4 + 1] = 1.6 * this.strokeScale;
                this.batch([ this.selectedPart ], box, width, height, dpr);
            }
            this.restore();
        }
    }
    AtlasGpuRoutes.covers = (area, box, scale) => Boolean(area && area.scale === scale && box.x >= area.x && box.y >= area.y && box.x + box.w <= area.x + area.w && box.y + box.h <= area.y + area.h);
    AtlasGpuRoutes.build = build;
    AtlasGpuRoutes.signature = signature;
    AtlasGpuRoutes.load = load;
    window.AtlasGpuRoutes = AtlasGpuRoutes;
})();