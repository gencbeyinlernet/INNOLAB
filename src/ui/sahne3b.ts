import * as THREE from 'three';
export interface Sahne3B { kok: THREE.Group; ciz(): void; yakinlas(f: number): void; sec(id: string | null): void; kapat(): void; canlandir(f: (dt: number) => boolean): void }
/** İsteğe bağlı çizim: yalnız değişiklik olduğunda render edilir (düşük donanımlı tahtalar için). */
export function sahneKur(cv: HTMLCanvasElement, tik: (id: string) => void, uzak = 9): Sahne3B {
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const s = new THREE.Scene(), kam = new THREE.PerspectiveCamera(38, 1, 0.1, 100), kok = new THREE.Group();
  s.add(kok, new THREE.HemisphereLight(0xffffff, 0x8a939c, 2.1));
  const g = new THREE.DirectionalLight(0xffffff, 2.4); g.position.set(4, 7, 6); s.add(g);
  let yaw = 0.6, pit = 0.35, d = uzak, bekle = false, olu = false;
  const ciz = () => { if (bekle || olu) return; bekle = true; requestAnimationFrame(() => { bekle = false; if (olu) return; const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; const p = r.getPixelRatio(); if (cv.width !== Math.floor(w * p) || cv.height !== Math.floor(h * p)) { r.setSize(w, h, false); kam.aspect = w / h; kam.updateProjectionMatrix(); } const u = d * Math.max(1, 1.25 / kam.aspect); kam.position.set(Math.sin(yaw) * Math.cos(pit) * u, Math.sin(pit) * u, Math.cos(yaw) * Math.cos(pit) * u); kam.lookAt(0, 0, 0); r.render(s, kam); }); };
  const pt = new Map<number, [number, number]>(); let yol = 0, ara = 0;
  const as = (e: PointerEvent) => { cv.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); yol = 0; ara = 0; };
  const hr = (e: PointerEvent) => { const o = pt.get(e.pointerId); if (!o) return; const dx = e.clientX - o[0], dy = e.clientY - o[1]; pt.set(e.pointerId, [e.clientX, e.clientY]); yol += Math.abs(dx) + Math.abs(dy);
    if (pt.size === 1) { yaw -= dx * 0.008; pit = Math.max(-1.3, Math.min(1.4, pit + dy * 0.008)); } else { const [a, b] = [...pt.values()]; const m = Math.hypot(a[0] - b[0], a[1] - b[1]); if (ara) d = Math.max(4, Math.min(22, d * (ara / m))); ara = m; } ciz(); };
  const bi = (e: PointerEvent) => { if (pt.size === 1 && yol < 8) { const b = cv.getBoundingClientRect(); const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1), kam);
      for (const h of ray.intersectObjects(kok.children, true)) { let o: THREE.Object3D | null = h.object; while (o && !o.userData.id) o = o.parent; if (o?.visible && o.userData.id && !o.userData.gec) { tik(o.userData.id); break; } } } pt.delete(e.pointerId); };
  const te = (e: WheelEvent) => { e.preventDefault(); d = Math.max(4, Math.min(22, d * (1 + e.deltaY * 0.001))); ciz(); };
  cv.addEventListener('pointerdown', as); cv.addEventListener('pointermove', hr); cv.addEventListener('pointerup', bi); cv.addEventListener('pointercancel', (e) => pt.delete(e.pointerId)); cv.addEventListener('wheel', te, { passive: false });
  const ro = new ResizeObserver(ciz); ro.observe(cv);
  return { kok, ciz, yakinlas: (f) => { d = Math.max(4, Math.min(22, d * f)); ciz(); },
    sec: (id) => { kok.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (!m?.emissive) return; let p: THREE.Object3D | null = o; while (p && !p.userData.id) p = p.parent; m.emissive.setHex(p?.userData.id === id && id ? 0x1f5fd0 : 0); m.emissiveIntensity = 0.55; }); ciz(); },
    canlandir: (f) => { let son = performance.now(); const dn = (t: number) => { if (olu) return; const dt = Math.min(0.05, (t - son) / 1000); son = t; const devam = f(dt); ciz(); if (devam) requestAnimationFrame(dn); }; requestAnimationFrame(dn); },
    kapat: () => { olu = true; ro.disconnect(); kok.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose?.(); }); r.dispose(); r.forceContextLoss(); } };
}
export const mat = (c: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.35, roughness: 0.5, ...o });
export const orgu = (g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number] = [0, 0, 0], r: [number, number, number] = [0, 0, 0]) => { const x = new THREE.Mesh(g, m); x.position.set(...p); x.rotation.set(...r); return x; };
export { THREE };
