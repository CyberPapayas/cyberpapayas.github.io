import catalog from '../data/escenarios.json';
import data from '../data/diagnostico.json';

const assetLabels: Record<string, string> = {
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

  function draw() {
    const width = canvas.clientWidth;
    if (!width) return;
    const height = canvas.clientHeight;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.scale(ratio, ratio);
    const styles = getComputedStyle(container);
    const orange = styles.getPropertyValue('--papaya-bg').trim();
    const ink = styles.color;
    const grid = 'rgba(255,255,255,.24)';
    const threats = [...new Set(items.map(item => item.tipo))];
    const rows = Math.max(1, threats.length);
    const assets = [...new Set(items.map(item => item.asset.id))];
    const cols = Math.max(1, assets.length);
    const span = width - 160;
    const depth = Math.max(26 * rows, (height - 120) * .48);
    const rise = height - depth - 120;
    type Point = [number, number];
    function project(x: number, y: number, z = 0): Point {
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
    for (const z of [0, 5, 10, 15, 20, 25]) {
      line(project(0, 0, z), project(0, rows, z));
      line(project(0, rows, z), project(cols, rows, z));
      label(String(z), [25, project(0, 0, z)[1]]);
    }
    for (const [x, y] of [[0, 0], [0, rows], [cols, rows]]) line(project(x, y), project(x, y, 25));
    label('Z · Riesgo', [43, 12], orange);
    label('X · Activos', [40 + span * .36, height - 12], orange);
    label('Y · Amenazas', [width - 65, project(cols, rows)[1] - 20], orange);
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'left';
    threats.forEach((threat, row) => {
      const [x, y] = project(cols, row + .5);
      const active = items[picker.selectedIndex]?.tipo === threat;
      label(threat, [x + 10, y], active ? orange : ink);
    });
    ctx.textAlign = 'center';
    targets = [];
    const labeled = new Set<string>();
    const points = items.map((item, index) => {
      const row = threats.indexOf(item.tipo);
      const x = assets.indexOf(item.asset.id) + .5;
      const y = row + .5;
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
    for (const point of points.sort((a, b) => a.base[1] - b.base[1])) {
      const { x, y, base, index, active, score } = point;
      const top = project(x, y, score ?? 0);
      if (score !== null) {
        const corners = [[-.36,-.36],[.36,-.36],[.36,.36],[-.36,.36]];
        const gradient = ctx.createLinearGradient(0, base[1], 0, base[1] - rise);
        gradient.addColorStop(0, '#528acb');
        gradient.addColorStop(.5, '#f7d55f');
        gradient.addColorStop(1, orange);
        for (const side of [3, 2, 0, 1]) {
          const a = corners[side], b = corners[(side + 1) % 4];
          ctx.beginPath();
          ctx.moveTo(...top);
          ctx.lineTo(...project(x + a[0], y + a[1]));
          ctx.lineTo(...project(x + b[0], y + b[1]));
          ctx.closePath();
          ctx.fillStyle = gradient;
          ctx.fill();
          ctx.strokeStyle = grid;
          ctx.stroke();
          for (let level = 5; level < score; level += 5) {
            const t = 1 - level / score;
            line(project(x + t*a[0], y + t*a[1], level), project(x + t*b[0], y + t*b[1], level));
          }
        }
      }
      ctx.beginPath();
      ctx.arc(...top, active ? 5 : 3, 0, Math.PI * 2);
      ctx.fillStyle = score === null ? styles.backgroundColor : orange;
      ctx.fill();
      ctx.strokeStyle = active ? orange : ink;
      ctx.stroke();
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
      ...target, distance: Math.hypot(target.x - event.offsetX, target.y - event.offsetY),
    })).sort((a,b) => a.distance - b.distance)[0];
    if (nearest && nearest.distance < 18) {
      picker.selectedIndex = nearest.index;
      selectScenario();
    }
  });
  new ResizeObserver(draw).observe(canvas);
  return (answers: FormData, focusId?: string) => {
    const previous = focusId ?? picker.value;
    items = scenarios(answers);
    canvas.style.minWidth = Math.max(320, 160 + items.length * 26) + 'px';
    picker.replaceChildren(...items.map(({ asset, tipo, id, score }) => {
      return new Option(`${asset.nombre} · ${tipo} · ${score ?? 'Por valorar'}`, id);
    }));
    picker.hidden = !items.length;
    if (items.some(item => item.id === previous)) picker.value = previous;
    summary.textContent = `${items.filter(item => item.score !== null).length} de ${items.length} riesgos valorados`;
    draw();
  };
}
