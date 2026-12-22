import { useEffect, useRef } from "react";

// Sample a folded surface in rows. The travelling pulse settles after the reveal.
export default function SignalField() {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext("2d");
    if (!context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let frame;
    let width, height, columns, pulses, offsets;

    function draw(time) {
      const progress = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, (time - start) / 3200));
      const drift = (1 - progress) ** 3;
      // Every row shares the same pulse at a given horizontal position.
      const fade = Math.min(1, progress * 4);
      for (let column = 0; column <= columns; column++) {
        const delta = column / columns - progress * 1.45 + 0.2;
        pulses[column] = Math.exp(-180 * delta * delta);
      }
      context.clearRect(0, 0, width, height);
      for (let row = 0; row < 29; row++) {
        const depth = row / 28;
        const phase = depth * 3.6 + drift * 3;
        context.fillStyle = row % 7 === 0 ? "#d9ef97" : "#84d4ad";
        for (let column = 0; column <= columns; column++) {
          const u = column / columns;
          const pulse = pulses[column];
          const ridge =
            Math.sin(u * 7 + phase) * 0.15 + Math.sin(u * 11 - phase) * 0.08;
          const y =
            height *
            (0.63 + depth * 0.36 + ridge - offsets[column] - pulse * 0.09);
          const size = 1.1 + depth * 1.1 + pulse * 1.6;
          context.globalAlpha =
            (0.24 + depth * 0.5 + pulse * 0.25) * fade;
          context.fillRect(column * 9, y, size, size);
        }
      }
      if (progress < 1) frame = requestAnimationFrame(draw);
    }

    function refresh() {
      cancelAnimationFrame(frame);
      width = element.clientWidth;
      height = element.clientHeight;
      columns = Math.max(1, Math.ceil(width / 9));
      pulses = new Float32Array(columns + 1);
      offsets = Float32Array.from(pulses, (_, i) => 0.38 * (i / columns) ** 3);
      const scale = Math.min(window.devicePixelRatio, 2);
      element.width = width * scale;
      element.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      draw(performance.now());
    }
    const observer = new ResizeObserver(refresh);
    observer.observe(element);
    reduced.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", refresh);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" className="signal-field" />;
}
