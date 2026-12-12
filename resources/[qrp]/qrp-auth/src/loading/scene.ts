export type SceneMotion = { targetX: number; targetY: number; currentX: number; currentY: number };

export function sceneMotion(preview: boolean): SceneMotion {
  const local: SceneMotion = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
  if (!preview) return local;
  try {
    const host = window.parent as Window & { __qrpScene?: SceneMotion };
    if (!host || host === window) return local;
    host.__qrpScene ??= { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
    return host.__qrpScene;
  } catch {
    return local;
  }
}

export function trackScene(scene: HTMLElement, screen: HTMLElement, motion: SceneMotion, preview: boolean) {
  screen.addEventListener("pointermove", (event) => {
    const rect = screen.getBoundingClientRect();
    motion.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * -46;
    motion.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * -28;
  });
  if (!preview) {
    screen.addEventListener("pointerleave", () => {
      motion.targetX = 0;
      motion.targetY = 0;
    });
  }
  let frameId = 0;
  const frame = () => {
    motion.currentX += (motion.targetX - motion.currentX) * 0.07;
    motion.currentY += (motion.targetY - motion.currentY) * 0.07;
    const drift = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Math.sin(performance.now() / 4200) * 6;
    scene.style.transform = `translate3d(${motion.currentX + drift}px, ${motion.currentY}px, 0)`;
    frameId = requestAnimationFrame(frame);
  };
  frame();
  window.addEventListener("pagehide", () => cancelAnimationFrame(frameId));
}
