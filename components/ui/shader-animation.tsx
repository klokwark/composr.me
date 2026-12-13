"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const vertexShader = `#version 300 es
void main() {
  vec2 position = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShader = `#version 300 es
precision highp float;
uniform vec2 resolution;
uniform float time;
out vec4 color;

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);
  float radius = length(uv);
  float ripple = mod(uv.x + uv.y, 0.2) * 0.38;
  float strength = 0.0;

  for (int band = 0; band < 3; band++) {
    for (int line = 1; line < 5; line++) {
      float offset = float(band) / 3.0 + float(line) * 0.012;
      float phase = fract(time * 0.085 + offset);
      float distanceToLine = abs(phase * 2.65 - radius + ripple);
      float envelope = smoothstep(0.0, 0.12, phase) * (1.0 - smoothstep(0.83, 1.0, phase));
      strength += envelope * 0.0014 * float(line * line) / max(distanceToLine, 0.008);
    }
  }

  float hue = smoothstep(-1.3, 1.0, uv.x - uv.y * 0.7);
  vec3 tint = mix(vec3(1.0, 0.73, 0.57), vec3(0.65, 0.74, 1.0), hue);
  color = vec4(tint, 1.0 - exp(-strength * 0.78));
}
`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;

  gl.deleteShader(shader);
  return null;
}

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    depth: false,
    premultipliedAlpha: false,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, vertexShader);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentShader);
  const program = gl.createProgram();

  if (vertex && fragment && program) {
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
  }

  if (vertex) gl.deleteShader(vertex);
  if (fragment) gl.deleteShader(fragment);
  if (!program) return null;
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  const resolution = gl.getUniformLocation(program, "resolution");
  const time = gl.getUniformLocation(program, "time");

  const resize = () => {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    const scale = Math.min(1, 128 / Math.max(clientWidth, clientHeight));
    canvas.width = Math.round(clientWidth * scale);
    canvas.height = Math.round(clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
  };

  const size = new ResizeObserver(resize);
  size.observe(canvas);
  resize();

  return {
    draw(seconds: number) {
      if (gl.isContextLost()) return false;
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return true;
    },
    dispose() {
      size.disconnect();
      gl.deleteProgram(program);
    },
  };
}

export function ShaderAnimation({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer: ReturnType<typeof createRenderer>;
    let attempted = false;
    let visible = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = 0;
    let seconds = 0.5;

    const draw = () => {
      timer = undefined;
      const now = performance.now();
      if (last) seconds += Math.min(now - last, 110) / 1000;
      last = now;
      if (renderer?.draw(seconds)) timer = setTimeout(draw, 56);
    };

    const sync = () => {
      if (!visible || document.hidden || motion.matches) {
        clearTimeout(timer);
        timer = undefined;
        last = 0;
        return;
      }

      if (!attempted) {
        attempted = true;
        renderer = createRenderer(canvas);
      }
      if (renderer && timer === undefined) draw();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      renderer?.dispose();
    };
  }, []);

  return (
    <div className={cn("pointer-events-none overflow-hidden motion-reduce:hidden", className)} aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" width={1} height={1} />
    </div>
  );
}
