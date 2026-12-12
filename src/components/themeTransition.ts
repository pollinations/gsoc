/**
 * The light/dark switch animation: a "pollen wipe" drawn with WebGL.
 *
 * 1. Cover: a blob in the new theme's background grows from the switch,
 *    with a noisy edge and a honey rim, until it covers the window.
 * 2. Swap: the theme changes underneath, while the window is covered.
 * 3. Dissolve: the blob breaks up into specks and disappears.
 *
 * Kept cheap: one full-screen triangle, a few lines of shader, one canvas
 * reused between switches, at most 1.5 device pixels per CSS pixel, and the
 * shader compiled ahead of time (prepare() runs when the pointer reaches the
 * switch). People who ask for reduced motion, and browsers without WebGL, get
 * an instant switch.
 */

const COVER_MS = 380;
const DISSOLVE_MS = 320;

// Background colours of the two themes (the app background tokens, also used as theme-color).
const LIGHT_BG: [number, number, number] = [0xe7 / 255, 0xe0 / 255, 0xd2 / 255];
const DARK_BG: [number, number, number] = [0x1b / 255, 0x1a / 255, 0x18 / 255];
// The brand honey, for the rim.
const HONEY: [number, number, number] = [0xff / 255, 0xd7 / 255, 0x6d / 255];

const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAGMENT = `
precision mediump float;
uniform vec2 res;
uniform vec2 origin;
uniform float cover;
uniform float dissolve;
uniform vec3 bg;
uniform vec3 rim;

float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 q) {
  vec2 i = floor(q), f = fract(q);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  float reach = length(max(origin, res - origin));
  float d = length(px - origin) / reach;
  float n = noise(px / 46.0) * 0.6 + noise(px / 13.0) * 0.4;
  float edge = cover * 1.18 - 0.12 * n;
  float inside = 1.0 - smoothstep(edge - 0.012, edge, d);
  float ring = smoothstep(edge - 0.06, edge - 0.012, d) * inside * (1.0 - cover * cover);
  float specks = noise(px / 7.0);
  float keep = smoothstep(dissolve - 0.08, dissolve, specks * 0.85 + n * 0.15 + 0.08);
  float a = inside * keep;
  gl_FragColor = vec4(mix(bg, rim, ring * 0.85) * a, a);
}
`;

type Gl = {
    canvas: HTMLCanvasElement;
    gl: WebGLRenderingContext;
    uniforms: Record<"res" | "origin" | "cover" | "dissolve" | "bg" | "rim", WebGLUniformLocation | null>;
};

let state: Gl | null | undefined;
let running = false;

function reducedMotion() {
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** Create the canvas and compile the shader. Safe to call often; does the work once. */
export function prepare(): Gl | null {
    if (state !== undefined) return state;
    state = null;
    if (typeof window === "undefined" || reducedMotion()) return null;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483646;pointer-events:none;display:none";
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return null;
    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return null;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    // One triangle that covers the whole viewport.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const uniforms = {
        res: gl.getUniformLocation(program, "res"),
        origin: gl.getUniformLocation(program, "origin"),
        cover: gl.getUniformLocation(program, "cover"),
        dissolve: gl.getUniformLocation(program, "dissolve"),
        bg: gl.getUniformLocation(program, "bg"),
        rim: gl.getUniformLocation(program, "rim"),
    };
    document.body.appendChild(canvas);
    state = { canvas, gl, uniforms };
    return state;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeIn = (t: number) => t * t;

/**
 * Play the wipe from `origin` (viewport CSS pixels) towards the theme
 * `toDark`, and call `swap` once the window is covered.
 */
export function playThemeTransition(origin: { x: number; y: number }, toDark: boolean, swap: () => void) {
    const ready = running ? null : prepare();
    if (!ready) {
        swap();
        return;
    }
    running = true;
    const { canvas, gl, uniforms } = ready;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.round(window.innerWidth * scale);
    const height = Math.round(window.innerHeight * scale);
    canvas.width = width;
    canvas.height = height;
    canvas.style.display = "block";
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uniforms.res, width, height);
    // WebGL's y axis points up.
    gl.uniform2f(uniforms.origin, origin.x * scale, height - origin.y * scale);
    gl.uniform3fv(uniforms.bg, toDark ? DARK_BG : LIGHT_BG);
    gl.uniform3fv(uniforms.rim, HONEY);

    const draw = (cover: number, dissolve: number) => {
        gl.uniform1f(uniforms.cover, cover);
        gl.uniform1f(uniforms.dissolve, dissolve);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const start = performance.now();
    let swapped = false;
    const frame = (now: number) => {
        const elapsed = now - start;
        if (elapsed < COVER_MS) {
            draw(easeInOut(elapsed / COVER_MS), 0);
        } else {
            if (!swapped) {
                swapped = true;
                swap();
            }
            const t = Math.min((elapsed - COVER_MS) / DISSOLVE_MS, 1);
            draw(1, easeIn(t) * 1.2);
            if (t >= 1) {
                gl.clear(gl.COLOR_BUFFER_BIT);
                canvas.style.display = "none";
                running = false;
                return;
            }
        }
        requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
}
