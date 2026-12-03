(() => {
    "use strict";
    const ids = [ "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune" ];
    const vertex = `attribute vec2 a;uniform vec2 center;uniform vec2 radius;uniform float extent;varying vec2 p;void main(){p=a*extent;gl_Position=vec4(center+a*radius*extent,0.,1.);}`;
    const fragment = `precision highp float;\n    varying vec2 p;uniform sampler2D tex;uniform float angle;uniform float rings;uniform float pixel;\n    vec4 over(vec4 a,vec4 b){return a+b*(1.-a.a);}\n    void main(){\n      float d=length(p),aa=pixel*1.1,disc=1.-smoothstep(1.-aa,1.+aa,d);\n      vec3 n=vec3(p.x,p.y,sqrt(max(0.,1.-dot(p,p))));\n      vec2 uv=vec2(atan(n.x,n.z)/6.283185+.5+angle,asin(clamp(n.y,-1.,1.))/3.141593+.5);\n      vec3 c=texture2D(tex,uv).rgb;float light=.22+.78*max(0.,dot(n,normalize(vec3(-.7,.4,1.))));\n      vec4 globe=vec4(c*light*disc,disc),ring=vec4(0.);\n      vec2 q=mat2(.70710678,.70710678,-.70710678,.70710678)*p;\n      if(rings>.5){\n        float r=length(vec2(q.x,q.y/.32));\n        float edge=aa*length(vec2(q.x,q.y/.1024))/max(r,.001);\n        float cover=smoothstep(1.3-edge,1.3+edge,r)*(1.-smoothstep(2.05-edge,2.05+edge,r));\n        // Analytic concentric bands: resolution-independent geometry, no bitmap\n        // or high-frequency texture. Every band shares the antialiased edge.\n        vec3 shade=vec3(.65,.59,.46);\n        shade=mix(shade,vec3(.80,.75,.62),smoothstep(1.40-edge,1.40+edge,r));\n        shade=mix(shade,vec3(.71,.65,.51),smoothstep(1.63-edge,1.63+edge,r));\n        shade=mix(shade,vec3(.44,.40,.32),smoothstep(1.74-edge,1.74+edge,r));\n        shade=mix(shade,vec3(.75,.70,.57),smoothstep(1.80-edge,1.80+edge,r));\n        shade=mix(shade,vec3(.65,.59,.47),smoothstep(1.94-edge,1.94+edge,r));\n        ring=vec4(shade*cover,cover);\n      }\n      // In screen coordinates q.y<0 is the lower-left, near half of the ring.\n      gl_FragColor=q.y<0.?over(ring,globe):over(globe,ring);\n      if(gl_FragColor.a<.001)discard;\n    }`;
    class AtlasPlanets {
        constructor(canvas, {size: size = 1024, onChange: onChange = () => {}} = {}) {
            this.canvas = canvas;
            this.onChange = onChange;
            this.angle = 0;
            this.last = null;
            this.ready = false;
            this.textures = [];
            try {
                this.gl = canvas.getContext("webgl", {
                    alpha: true,
                    antialias: true,
                    premultipliedAlpha: true,
                    powerPreference: "low-power"
                });
                if (!this.gl) throw Error("WebGL unavailable");
                this.setup();
                canvas.addEventListener("webglcontextlost", e => {
                    e.preventDefault();
                    this.generation = (this.generation || 0) + 1;
                    this.textures = [];
                    this.ready = false;
                    this.last = null;
                    this.onChange();
                });
                canvas.addEventListener("webglcontextrestored", () => {
                    this.setup();
                    this.load(this.size || size);
                });
                this.promise = this.load(size);
            } catch {
                this.promise = Promise.resolve(false);
            }
        }
        setup() {
            const gl = this.gl, shader = (type, source) => {
                const s = gl.createShader(type);
                gl.shaderSource(s, source);
                gl.compileShader(s);
                if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error("Planet shader unavailable");
                return s;
            };
            this.program = gl.createProgram();
            gl.attachShader(this.program, shader(gl.VERTEX_SHADER, vertex));
            gl.attachShader(this.program, shader(gl.FRAGMENT_SHADER, fragment));
            gl.linkProgram(this.program);
            if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) throw Error("Planet program unavailable");
            gl.useProgram(this.program);
            this.u = Object.fromEntries([ "center", "radius", "extent", "angle", "rings", "pixel", "tex" ].map(n => [ n, gl.getUniformLocation(this.program, n) ]));
            const buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([ -1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1 ]), gl.STATIC_DRAW);
            const a = gl.getAttribLocation(this.program, "a");
            gl.enableVertexAttribArray(a);
            gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
            gl.uniform1i(this.u.tex, 0);
        }
        async load(size) {
            const generation = this.generation = (this.generation || 0) + 1;
            this.size = Number(size);
            try {
                const images = await Promise.all(ids.map(id => new Promise((resolve, reject) => {
                    const image = new Image, url = "assets/rotation/" + id + "-" + size + ".webp";
                    image.onload = () => resolve(image);
                    image.onerror = reject;
                    image.src = window.ATLAS_IMAGES?.[url] || url;
                })));
                if (generation !== this.generation) return false;
                const gl = this.gl;
                for (const texture of this.textures) gl.deleteTexture(texture);
                this.textures = images.map(image => {
                    const texture = gl.createTexture();
                    gl.bindTexture(gl.TEXTURE_2D, texture);
                    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
                    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
                    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
                    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
                    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
                    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
                    gl.generateMipmap(gl.TEXTURE_2D);
                    return texture;
                });
                this.ready = true;
                this.canvas.dataset.quality = String(size);
                this.onChange();
                return true;
            } catch {
                this.ready = false;
                this.onChange();
                return false;
            }
        }
        static phase(id, angle) {
            return (id === "venus" || id === "uranus" ? -angle : angle) + (id === "earth" ? -.25 : 0);
        }
        clock(now, moving) {
            if (moving && this.last !== null) this.angle = (this.angle + Math.min(100, Math.max(0, now - this.last)) / 6e4) % 1;
            this.last = moving ? now : null;
        }
        draw(discs) {
            const gl = this.gl;
            if (!gl || !this.ready) return;
            gl.viewport(0, 0, this.canvas.width, this.canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.useProgram(this.program);
            for (const b of discs) {
                const i = ids.indexOf(b.id);
                if (i < 0) continue;
                const extent = b.id === "saturn" ? 2.2 : 1.2;
                if (b.x + b.r * extent < 0 || b.y + b.r * extent < 0 || b.x - b.r * extent > this.canvas.width || b.y - b.r * extent > this.canvas.height) continue;
                gl.uniform2f(this.u.center, b.x / this.canvas.width * 2 - 1, 1 - b.y / this.canvas.height * 2);
                gl.uniform2f(this.u.radius, b.r / this.canvas.width * 2, b.r / this.canvas.height * 2);
                gl.uniform1f(this.u.extent, extent);
                gl.uniform1f(this.u.rings, b.id === "saturn" ? 1 : 0);
                gl.uniform1f(this.u.pixel, 1 / Math.max(1, b.r));
                gl.uniform1f(this.u.angle, AtlasPlanets.phase(b.id, this.angle));
                gl.bindTexture(gl.TEXTURE_2D, this.textures[i]);
                gl.drawArrays(gl.TRIANGLES, 0, 6);
            }
        }
    }
    AtlasPlanets.ids = ids;
    window.AtlasPlanets = AtlasPlanets;
})();