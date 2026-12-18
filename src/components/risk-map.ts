import catalog from '../data/escenarios.json';
import data from '../data/diagnostico.json';

const assetLabels: Record<string, string> = {
  'lan-local': 'LAN', 'caja-local': 'Caja', 'pedidos-local': 'Pedidos',
  equipo: 'Claves', linea: 'SIM', mensajes: 'Mensajes', nube: 'Nube',
  conexion: 'Red y VPN', programas: 'Apps', correo: 'Correo', movil: 'Celular',
  dinero: 'Pagos', fuentes: 'Fuentes', archivos: 'Archivos', material: 'Fotos',
  ubicacion: 'Ubicación', redes: 'Redes',
};

export const definitions = data.activos.flatMap(asset => [
  { id: asset.id, asset, tipo: asset.tipoAmenaza, situacion: asset.amenaza },
  ...catalog.adicionales.filter(item => item.activo === asset.id).map(item => ({ ...item, asset })),
]);

export function relevant(entry: typeof definitions[number], answers: FormData) {
  const actors = answers.getAll('actor');
  return answers.getAll('asset').includes(entry.asset.id) &&
    (!('actor' in entry) || (!actors.length && !('cdc' in entry)) || actors.includes(String(entry.actor)));
}

export function scenarios(answers: FormData) {
  return definitions.filter(entry => relevant(entry, answers)).map(entry => {
    const { asset, id } = entry;
    const value = answers.get('value-' + id);
    const chance = answers.get('chance-' + id);
    const product = Number(value) * Number(chance);
    const score = product > 0 ? product : null;
    const controls = [asset, ...data.controles.filter(item => item.activo === asset.id)];
    const gaps = controls.filter(item => answers.get('care-' + item.id) === 'No').length;
    return { ...entry, value, chance, score, gaps };
  });
}

export function setupMap(container: HTMLElement, controls: HTMLElement, onSelect: (id: string) => void) {
  const canvas = container.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const picker = controls.querySelector('select')!;
  const summary = container.querySelector('output')!;
  const detail = controls.querySelector('p')!;
  let items: ReturnType<typeof scenarios> = [];
  let targets: { x: number; y: number; index: number }[] = [];
  let zoom = 1;
  const viewport = canvas.parentElement!;
  const reset = container.querySelector<HTMLButtonElement>('[data-zoom="reset"]')!;
  let pinch: { distance: number; scale: number; x: number; y: number } | null = null;
  function setZoom(value: number) {
    zoom = Math.min(2, Math.max(.5, value));
    draw();
  }
  reset.onclick = () => {
    setZoom(1);
    viewport.scrollTo(0, 0);
  };
  function fingers(touches: TouchList) {
    const [a, b] = [touches[0], touches[1]];
    const rect = viewport.getBoundingClientRect();
    return {
      distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
      x: (a.clientX + b.clientX) / 2 - rect.left,
      y: (a.clientY + b.clientY) / 2 - rect.top,
    };
  }
  viewport.addEventListener('touchstart', event => {
    if (event.touches.length !== 2) { pinch = null; return; }
    event.preventDefault();
    const f = fingers(event.touches);
    pinch = { distance: Math.max(1, f.distance), scale: zoom,
      x: (viewport.scrollLeft + f.x) / zoom, y: (viewport.scrollTop + f.y) / zoom };
  }, { passive: false });
  viewport.addEventListener('touchmove', event => {
    if (!pinch || event.touches.length !== 2) return;
    event.preventDefault();
    const f = fingers(event.touches);
    setZoom(pinch.scale * f.distance / pinch.distance);
    viewport.scrollTo(pinch.x * zoom - f.x, pinch.y * zoom - f.y);
  }, { passive: false });
  viewport.addEventListener('touchend', () => { pinch = null; });
  viewport.addEventListener('touchcancel', () => { pinch = null; });
  viewport.addEventListener('keydown', event => {
    if (!['+', '=', '-', '0'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === '0') reset.click();
    else setZoom(zoom + (event.key === '-' ? -.25 : .25));
  });

  const flatView = container.querySelector<HTMLInputElement>('[data-flat-view]')!;
  flatView.addEventListener('change', draw);
  function draw() {
    if (!viewport.clientWidth) return;
    const width = Math.max(viewport.clientWidth, 320, 160 + items.length * 26);
    const height = Math.max(335, 170 + 24 * new Set(items.map(item => item.tipo)).size);
    canvas.style.width = width * zoom + 'px';
    canvas.style.height = height * zoom + 'px';
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio * zoom);
    canvas.height = Math.round(height * ratio * zoom);
    ctx.scale(ratio * zoom, ratio * zoom);
    const styles = getComputedStyle(container);
    const orange = styles.getPropertyValue('--papaya-bg').trim();
    const ink = styles.color;
    const grid = 'rgba(255,255,255,.24)';
    const threats = [...new Set(items.map(item => item.tipo))];
    const rows = Math.max(1, threats.length - 1);
    const assets = [...new Set(items.map(item => item.asset.id))];
    const cols = Math.max(1, assets.length - 1);
    const span = width - 160;
    const depth = Math.min(height * .56, Math.max(19 * rows, (height - 120) * .48));
    const rise = height - depth - 120;
    type Point = [number, number];
    function project(x: number, y: number, z = 0): Point {
      if (flatView.checked) return [40 + span * x / cols, height - 88 - (height - 125) * y / rows];
      return [40 + span * (.72 * x / cols + .28 * y / rows),
        height - 88 - depth * (.24 * (1 - x / cols) + .76 * y / rows) - rise * z / 25];
    }
    function line(from: Point, to: Point, color = grid) {
      ctx.beginPath();
      ctx.moveTo(...from);
      ctx.lineTo(...to);
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    function label(text: string, [x, y]: Point, color = ink) {
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
    }
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let x = 0; x <= cols; x++) line(project(x, 0), project(x, rows));
    for (let y = 0; y <= rows; y++) line(project(0, y), project(cols, y));
    if (!flatView.checked) {
    for (const z of [0, 5, 10, 15, 20, 25]) {
      line(project(0, 0, z), project(0, rows, z));
      line(project(0, rows, z), project(cols, rows, z));
      label(String(z), [25, project(0, 0, z)[1]]);
    }
    for (const [x, y] of [[0, 0], [0, rows], [cols, rows]]) line(project(x, y), project(x, y, 25));
    label('Z · Riesgo', [43, 12], orange);
    }
    label('X · Activos', [40 + span * .36, height - 12], orange);
    label('Y · Amenazas', [width - 65, project(cols, rows)[1] - 20], orange);
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'left';
    threats.forEach((threat, row) => {
      const [x, y] = project(cols, row);
      const active = items[picker.selectedIndex]?.tipo === threat;
      label(threat, [x + 10, y], active ? orange : ink);
    });
    ctx.textAlign = 'center';
    targets = [];
    const labeled = new Set<string>();
    const points = items.map((item, index) => {
      const row = threats.indexOf(item.tipo);
      const x = assets.indexOf(item.asset.id);
      const y = row;
      const [tx, ty] = project(x, 0);
      const active = index === picker.selectedIndex;
      if (!labeled.has(item.asset.id)) {
      labeled.add(item.asset.id);
      ctx.save();
      ctx.translate(tx, ty + 9);
      ctx.rotate(-Math.PI / 3);
      ctx.textAlign = 'right';
      label(assetLabels[item.asset.id] ?? item.asset.id, [0, 0], items[picker.selectedIndex]?.asset.id === item.asset.id ? orange : ink);
      ctx.restore();
      }
      return { ...item, index, x, y, active, base: project(x, y) };
    });
    const heights = new Map<string, number>();
    for (const point of points) {
      if (point.score !== null) heights.set([point.x, point.y].join(','), point.score);
    }
    function vertex(x: number, y: number) {
      const score = heights.get([x, y].join(','));
      return { xy: project(x, y, score ?? 0), score };
    }
    // Unrated intersections anchor the wireframe; only measured faces receive a solid fill.
    for (let y = threats.length - 2; !flatView.checked && y >= 0; y--) {
      for (let x = 0; x < assets.length - 1; x++) {
        const face = [vertex(x,y), vertex(x+1,y), vertex(x+1,y+1), vertex(x,y+1)];
        const scores = face.flatMap(v => v.score === undefined ? [] : [v.score]);
        ctx.beginPath();
        ctx.moveTo(...face[0].xy);
        for (const v of face.slice(1)) ctx.lineTo(...v.xy);
        ctx.closePath();
        if (scores.length && !flatView.checked) {
          const low = face.reduce((a,b) => (a.score ?? 0) < (b.score ?? 0) ? a : b);
          const high = face.reduce((a,b) => (a.score ?? 0) > (b.score ?? 0) ? a : b);
          const color = (z: number) => z < 9 ? '#417fb4' : z < 16 ? '#e3b84f' : orange;
          const gradient = ctx.createLinearGradient(...low.xy, ...high.xy);
          gradient.addColorStop(0, low.score === undefined ? 'transparent' : color(low.score));
          gradient.addColorStop(1, color(high.score!));
          ctx.fillStyle = low.score === high.score ? color(high.score!) : gradient;
          ctx.globalAlpha = scores.length === 4 ? .92 : .36;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.strokeStyle = scores.length ? 'rgba(255,255,255,.6)' : grid;
        ctx.stroke();
      }
    }
    // A single row or column still forms a connected profile.
    if (assets.length === 1 || threats.length === 1) {
      for (let x = 1; x < assets.length; x++) line(vertex(x-1,0).xy, vertex(x,0).xy, ink);
      for (let y = 1; y < threats.length; y++) line(vertex(0,y-1).xy, vertex(0,y).xy, ink);
    }
    for (const point of points.sort((a, b) => a.base[1] - b.base[1])) {
      const { x, y, index, active, score } = point;
      const top = project(x, y, score ?? 0);
      ctx.beginPath();
      ctx.arc(...top, active ? 7 : flatView.checked ? 6 : 3, 0, Math.PI * 2);
      const solidPriorityColors = ['#45bf70', '#a1cb35', '#ffd426', '#ff861f', '#ff4b50'];
      ctx.fillStyle = score === null ? styles.backgroundColor : flatView.checked ? solidPriorityColors[Math.ceil(score / 5) - 1] : orange;
      ctx.fill();
      if (active || score === null || !flatView.checked) {
        ctx.strokeStyle = active && flatView.checked ? ink : active ? orange : ink;
        ctx.stroke();
      }
      if (active) label(score === null ? '?' : String(score), [top[0], top[1] - 14]);
      targets.push({ x: top[0], y: top[1], index });
    }
    const current = points.find(point => point.active);
    detail.textContent = current
      ? `${current.tipo} · ${current.score === null ? 'Por valorar' : current.score + ' de 25'}. ${current.situacion} · ${current.gaps} prácticas por revisar`
      : 'Al elegir perfiles o recursos aparecerán aquí los escenarios que puedes valorar.';
  }
  function selectScenario() {
    draw();
    if (picker.value) onSelect(picker.value);
  }
  picker.addEventListener('change', selectScenario);
  canvas.addEventListener('click', event => {
    const nearest = targets.map(target => ({
      ...target, distance: Math.hypot(target.x * zoom - event.offsetX, target.y * zoom - event.offsetY),
    })).sort((a,b) => a.distance - b.distance)[0];
    if (nearest && nearest.distance < 18) {
      picker.selectedIndex = nearest.index;
      selectScenario();
    }
  });
  new ResizeObserver(draw).observe(viewport);
  return (answers: FormData, focusId?: string) => {
    const previous = focusId ?? picker.value;
    items = scenarios(answers);
    picker.replaceChildren(...items.map(({ asset, tipo, id, score }) => {
      return new Option(`${asset.nombre} · ${tipo} · ${score ?? 'Por valorar'}`, id);
    }));
    picker.hidden = !items.length;
    if (items.some(item => item.id === previous)) picker.value = previous;
    summary.textContent = `${items.filter(item => item.score !== null).length} de ${items.length} riesgos valorados`;
    draw();
  };
}
