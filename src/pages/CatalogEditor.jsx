import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { products, productCategories } from '../constants/products';
import { supabase } from '../services/supabase';

const tamilCategories = {
  'Traditional Rice Varieties & Flours': 'பாரம்பரிய அரிசி மற்றும் மாவு வகைகள்',
  Millets: 'சிறுதானியங்கள்',
  'Natural Sweeteners & Honey': 'இயற்கை இனிப்புகள் மற்றும் தேன்',
  'Spice Powders & Masalas': 'மசாலா மற்றும் பொடி வகைகள்',
  'Cold-Pressed Oils & Ghee': 'செக்கு எண்ணெய் மற்றும் நெய்',
  'Dals & Pulses (Paruppu & Payaru)': 'பருப்பு மற்றும் பயறு வகைகள்',
  'Herbal & Special Products': 'மூலிகை மற்றும் சிறப்புப் பொருட்கள்',
};

const fields = 'kind,item_key,available,price_inr';

export default function CatalogEditor({ tamil }) {
  const [rows, setRows] = useState(null);
  const [category, setCategory] = useState(productCategories[0]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const t = (en, ta) => tamil ? ta : en;
  const categoryName = key => tamil && tamilCategories[key] || key;
  const state = value => value ? t('Available', 'கிடைக்கும்') : t('Unavailable', 'கிடைக்காது');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const { data, error } = await supabase.from('catalog_overrides').select(fields);
        if (error) throw error;
        if (active) setRows(data);
      } catch {
        if (active) setMessage('error');
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const find = (kind, key) => rows.find(r => r.kind === kind && r.item_key === key);

  async function save(kind, key, changes, summary) {
    if (busy || !window.confirm(summary + '\n' + t('Save this change?', 'மாற்றத்தைச் சேமிக்கவா?'))) return;
    setBusy(true);
    setMessage('');
    try {
      const old = find(kind, key);
      const table = supabase.from('catalog_overrides');
      let query;
      if (old) {
        query = table.update(changes).eq('kind', kind).eq('item_key', key);
        // Refuse to overwrite a field changed by another family member.
        for (const field of Object.keys(changes)) {
          query = old[field] == null ? query.is(field, null) : query.eq(field, old[field]);
        }
      } else {
        query = table.insert({ kind, item_key: key, ...changes });
      }
      const { data, error } = await query.select(fields).single();
      if (error || !data) throw error;
      setRows(current => [...current.filter(row => row !== old), data]);
      setMessage('saved');
    } catch {
      setMessage('error');
    } finally {
      setBusy(false);
    }
  }

  function toggle(kind, key, label, enabled) {
    return (
      <button type="button" role="switch" aria-checked={enabled} aria-label={label}
        className={'rounded-full px-4 py-3 text-sm font-medium ' + (enabled ? 'bg-green-800' : 'bg-neutral-700')}
        onClick={() => save(kind, key, { available: !enabled }, label + '\n' + state(enabled) + ' → ' + state(!enabled))}>
        {state(enabled)}
      </button>
    );
  }

  if (message === 'error') return (
    <div role="alert" className="my-6 text-amber-200">
      {t('Could not confirm the latest data. Reload before editing.', 'தகவலை உறுதிப்படுத்த முடியவில்லை. மீண்டும் ஏற்றவும்.')}
      <button className="block underline py-3" onClick={() => window.location.reload()}>{t('Reload', 'மீண்டும் ஏற்று')}</button>
    </div>
  );
  if (!rows) return <p>{t('Loading…', 'ஏற்றுகிறது…')}</p>;
  const categoryOn = find('category', category)?.available ?? true;
  return (
    <fieldset disabled={busy} className="min-w-0 text-left space-y-4 my-5 disabled:opacity-75">
      <label className="block">{t('Category', 'பொருள் வகை')}
        <select value={category} onChange={e => { setCategory(e.target.value); setMessage(''); }}
          className="w-full mt-2 rounded-lg bg-neutral-800 p-3">
          {productCategories.map(key => <option key={key} value={key}>{categoryName(key)}</option>)}
        </select>
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span>{t('Whole category', 'முழு வகை')}</span>
        {toggle('category', category, categoryName(category), categoryOn)}
      </div>
      <p role="status" className="sticky top-0 bg-neutral-950 text-green-300">
        {busy ? t('Saving…', 'சேமிக்கிறது…') : message === 'saved' && t('Saved', 'சேமிக்கப்பட்டது')}
      </p>
      {products.filter(p => p.category === category).map(product => {
        const enabled = find('product', product.id)?.available ?? product.isAvailable;
        return (
          <section key={product.id} className="rounded-xl border border-neutral-700 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-semibold text-green-300 break-words">{product.name}</h2>
              {toggle('product', product.id, product.name, enabled)}
            </div>
            {(!categoryOn || !enabled) && <p className="text-amber-300 mt-3 text-sm">
              {t('All sizes are unavailable. Individual settings are preserved.', 'அனைத்து அளவுகளும் கிடைக்காது. தனிப்பட்ட அமைப்புகள் பாதுகாக்கப்படும்.')}
            </p>}
            {product.quantities.map(pack => {
              const row = find('pack', pack.id);
              const price = row?.price_inr ?? pack.price;
              const label = product.name + ' · ' + pack.size;
              return (
                <form key={pack.id + ':' + price} className="mt-4 border-t border-neutral-800 pt-4 flex flex-wrap gap-3 items-center"
                  onChange={() => setMessage('')}
                  onSubmit={event => {
                    event.preventDefault();
                    const next = event.currentTarget.elements.price.valueAsNumber;
                    if (next === price) return;
                    save('pack', pack.id, { price_inr: next }, label + '\n₹' + price + ' → ₹' + next);
                  }}>
                  <span className="w-20">{pack.size}</span>
                  {toggle('pack', pack.id, label, row?.available ?? pack.available)}
                  <label className="flex items-center gap-2">
                    {t('Price', 'விலை')} ₹
                    <input name="price" type="number" inputMode="numeric" min="1" max="2147483647" step="1" required
                      defaultValue={price} className="w-24 bg-neutral-800 p-3 rounded-lg" />
                  </label>
                  <button className="rounded-lg px-4 py-3 border border-green-600">{t('Save price', 'விலையைச் சேமி')}</button>
                </form>
              );
            })}
          </section>
        );
      })}
    </fieldset>
  );
}

CatalogEditor.propTypes = { tamil: PropTypes.bool.isRequired };
