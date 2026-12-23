import { loadKnowledge, pilot, type Item } from './knowledge';

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const button = (id: string) => el<HTMLButtonElement>(id);
function add<K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, text = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}

const questions = ['¿Quién eres?', '¿Qué haces?', '¿Qué necesitas proteger?', 'Tu superficie de ataque'];
const hints = [
  'Puedes elegir varios perfiles o continuar sin seleccionar ninguno.',
  'Confirma tus actividades. Las sugerencias son opcionales y puedes añadir otras.',
  'Elige al menos un activo. Un activo es algo que te importa proteger.',
  'Elige un cruce para explorar cómo un canal podría afectar a un activo. Un canal posible no confirma una exposición.',
];
const examples: Record<string,string> = {
  'id:CDAV-001': 'WhatsApp, Signal o Telegram',
  'id:CDAV-002': 'Gmail u Outlook',
  'id:CDAV-003': 'Por teléfono o WhatsApp',
  'id:CDAV-005': 'Instagram o Facebook',
};
const dialog = document.querySelector<HTMLDialogElement>('.diagnosis dialog')!;
const answer = el<HTMLSelectElement>('answer');
const note = el<HTMLTextAreaElement>('note');
const selected = [new Set<string>(), new Set<string>(), new Set<string>()];
const answers = new Map<string,string>();
const reviews = new Map<string,{asset:string; vector:string; classification:string; note:string}>();
let catalogs: Item[][];
let step = 0;
let list = matchMedia('(max-width: 48rem)').matches;
let reviewing = false;

function updateControls() {
  const count = selected[step]?.size ?? 0;
  el('count').textContent = step === 3 ? '' : `${count} en tu selección`;
  button('next').disabled = step === 2 && !count;
}

function suggestions(index: number) {
  const previous = index ? catalogs[index-1].filter(item => selected[index-1].has(item.id)) : [];
  const items = catalogs[index].map(item => ({
    item, reasons: previous.filter(source => source.targets.includes(item.id)),
  }));
  return items.sort((a,b) => Number(!!b.reasons.length) - Number(!!a.reasons.length));
}

function choices() {
  for (const {item, reasons} of suggestions(step)) {
    const label = add(el('options'), 'label');
    const box = add(label, 'input');
    box.type = 'checkbox';
    box.checked = selected[step].has(item.id);
    const copy = add(label, 'span');
    add(copy, 'strong', item.name);
    add(copy, 'small', item.description);
    if (reasons.length) add(copy, 'small', 'Sugerencia por: ' + reasons.map(r => r.name).join(' · '));
    box.onchange = () => {
      if (box.checked) selected[step].add(item.id);
      else {
        selected[step].delete(item.id);
        if (step === 2) for (const channel of catalogs[3]) {
          const key = `${item.id}/${channel.id}`;
          answers.delete(key);
          reviews.delete(key);
        }
      }
      updateControls();
    };
  }
}

function summary() {
  const total = selected[2].size * catalogs[3].length;
  el('summary').textContent = `${selected[2].size} activos · ${catalogs[3].length} canales · ${
    reviewing ? reviews.size : answers.size} de ${total} cruces revisados`;
  button('download').disabled = !reviews.size;
}

function pair(parent: HTMLElement, asset: Item, channel: Item) {
  const key = `${asset.id}/${channel.id}`;
  const linked = asset.targets.includes(channel.id);
  const cell = add(parent, 'button');
  const refresh = () => {
    const value = reviewing ? reviews.get(key)?.classification : answers.get(key);
    const state = value || (linked ? 'Sin confirmar' : 'Sin documentar');
    cell.textContent = list ? `${asset.name} · ${state}` : state;
    cell.classList.toggle('marked', !!value);
    cell.setAttribute('aria-label', `${asset.name} · ${channel.name} · ${state}`);
  };
  refresh();
  cell.onclick = () => {
    el('pair-id').textContent = `${asset.id.slice(3)} / ${channel.id.slice(3)}`;
    el('pair-title').textContent = `${asset.name} × ${channel.name}`;
    el('asset-description').textContent = asset.description;
    el('channel-description').textContent = channel.description;
    el('evidence').textContent = linked
      ? 'CDDC documenta una posible relación directa. Confirma si aplica en tu caso.'
      : 'Este cruce aparece porque elegiste el activo. CDDC aún no documenta esta relación. Eso no significa que sea segura ni que estés en riesgo.';
    el('prompt').textContent = reviewing ? '¿Cómo clasificarías la relación?'
      : `¿Se puede acceder directamente a este activo por ${channel.name.toLowerCase()}?`;
    const options = reviewing
      ? ['Directa', 'Indirecta', 'No aplica', 'Requiere revisión', 'Dividir activo', 'Canal ambiguo', 'Falta un canal']
      : ['Aplica', 'No aplica', 'No sé'];
    answer.replaceChildren(new Option('Sin confirmar',''), ...options.map(text => new Option(text,text)));
    answer.value = (reviewing ? reviews.get(key)?.classification : answers.get(key)) ?? '';
    el('notes').hidden = !reviewing;
    note.value = reviewing ? reviews.get(key)?.note ?? '' : '';
    note.oninput = () => {
      if (!answer.value && note.value.trim()) answer.value = 'Requiere revisión';
    };
    dialog.querySelector('form')!.onsubmit = event => {
      event.preventDefault();
      if (reviewing) {
        if (answer.value) reviews.set(key, { asset: asset.id, vector: channel.id,
          classification: answer.value, note: note.value.trim() });
        else reviews.delete(key);
      } else if (answer.value) answers.set(key, answer.value);
      else answers.delete(key);
      refresh();
      summary();
      dialog.close();
    };
    dialog.showModal();
  };
}

function surface() {
  const assets = suggestions(2).map(({item}) => item).filter(a => selected[2].has(a.id));
  const grid = el('grid');
  grid.replaceChildren();
  button('layout').textContent = list ? 'Ver matriz' : 'Ver lista';
  button('review').setAttribute('aria-pressed', String(reviewing));
  button('download').hidden = !reviewing;
  el('mode').textContent = reviewing
    ? 'Revisión del modelo · El archivo incluye solo los cruces revisados aquí y sus notas. Pulsa «Revisar modelo» de nuevo para volver a tu diagnóstico.'
    : 'Vista personal · «Sin documentar» indica que falta una relación en el catálogo. Puedes registrar tu propia valoración.';
  summary();
  const table = list ? null : add(grid, 'table');
  if (table) {
    table.setAttribute('aria-label','Canales por activo');
    const row = table.createTHead().insertRow();
    for (const title of ['Canal', ...assets.map(a => a.name)]) add(row,'th',title).scope = 'col';
  }
  const body = table?.createTBody();
  for (const channel of catalogs[3]) {
    const row = body ? body.insertRow() : add(grid, 'article');
    const header = body ? add(row,'th',channel.name) : add(row,'h3',channel.name);
    if (body) header.setAttribute('scope','row');
    if (examples[channel.id]) add(header,'small',examples[channel.id]);
    for (const asset of assets) pair(body ? add(row,'td') : row, asset, channel);
  }
}

function render(focus = true) {
  document.querySelectorAll('.diagnosis .progress li').forEach((item,i) => {
    if (step === i) item.setAttribute('aria-current','step');
    else item.removeAttribute('aria-current');
  });
  el('question').textContent = questions[step];
  el('hint').textContent = hints[step];
  el('options').replaceChildren();
  el('grid').replaceChildren();
  el('surface').hidden = step !== 3;
  button('back').hidden = !step;
  button('next').hidden = step === 3;
  button('restart').hidden = step !== 3;
  button('next').textContent = step === 2 ? 'Explorar superficie →' : 'Continuar →';
  if (step === 3) surface(); else choices();
  updateControls();
  if (focus) {
    el('question').focus({preventScroll:true});
    el('journey').scrollIntoView();
  }
}

button('next').onclick = () => { step++; render(); };
button('back').onclick = () => { step--; render(); };
button('layout').onclick = () => { list = !list; surface(); };
button('review').onclick = () => { reviewing = !reviewing; surface(); };
button('cancel').onclick = () => dialog.close();
button('restart').onclick = () => {
  if (!confirm('¿Borrar todas las selecciones, respuestas y observaciones?')) return;
  selected.forEach(group => group.clear());
  answers.clear();
  reviews.clear();
  dialog.querySelector('form')!.reset();
  reviewing = false;
  step = 0;
  render();
};
button('download').onclick = () => {
  const data = JSON.stringify({ source: pilot, reviews: [...reviews.values()] }, null, 2);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  link.download = 'revision-cddc.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

async function load(retry = false) {
  const loading = el('loading');
  loading.hidden = false;
  button('retry').hidden = true;
  const status = loading.querySelector('p')!;
  status.textContent = 'Cargando los catálogos de CDDC…';
  try {
    catalogs = await loadKnowledge();
    loading.hidden = true;
    el('journey').hidden = false;
    render(retry);
  } catch {
    loading.hidden = false;
    el('journey').hidden = true;
    status.textContent = 'No pudimos cargar los cuatro catálogos compatibles. Comprueba tu conexión e inténtalo otra vez.';
    button('retry').hidden = false;
    if (retry) button('retry').focus();
  }
}
button('retry').onclick = () => load(true);
load();
