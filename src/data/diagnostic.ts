import catalog from './cda.json';
import data from './diagnostico.json';

const assets = new Map(catalog.assets.map(asset => [asset.key, asset]));

export default {
  ...data,
  activos: data.activos.map(item => {
    const asset = assets.get(item.id);
    if (!asset) throw new Error(`Falta el activo ${item.id} en CDA`);
    return { ...item, nombre: asset.title };
  }),
};
