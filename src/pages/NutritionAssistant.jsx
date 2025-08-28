import React, { useEffect, useMemo, useState } from 'react';

/*
NutritionAssistantPublic.jsx
- Single-file React component (Vite-ready)
- Inline CSS only (no external stylesheet)
- Responsive, accessible and simplified UI for the general public
- Adds: Export recommendations to PDF via browser print (format clair et lisible)

Design goals:
- Language simple et friendly (français)
- Minimal required inputs
- Presets pour accélérer (famille, étudiant, grossesse)
- Options avancées cachées
- Bouton "Exporter en PDF" qui ouvre une vue imprimable structurée

Integration:
- Placer ce fichier dans src/
- Importer dans App.jsx et afficher via le bouton footer :
  import NutritionAssistantPublic from './NutritionAssistantPublic';
  {showAssistant && <NutritionAssistantPublic onClose={() => setShowAssistant(false)} />}

Note: l'export PDF utilise la fonctionnalité d'impression du navigateur pour générer un PDF lisible et prêt pour le grand public.
*/

const PALETTE = {
  primary: '#d5cdc2',
  secondary: '#005c37',
  accent: '#6f951a',
  text: '#072b27',
  muted: '#4a554f',
  white: '#ffffff',
};

const styles = {
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 12 },
  modal: { width: '100%', maxWidth: 880, maxHeight: '92vh', background: PALETTE.primary, borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,0.35)', overflow: 'hidden', display: 'flex', flexDirection: 'column' },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: `1px solid rgba(0,0,0,0.06)`, background: PALETTE.secondary, color: PALETTE.white },
  body: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, padding: 18, overflowY: 'auto' },
  bodyMobile: { gridTemplateColumns: '1fr' },
  card: { background: PALETTE.white, borderRadius: 10, padding: 14, color: PALETTE.text, boxShadow: '0 6px 14px rgba(0,0,0,0.06)' },
  label: { display: 'block', fontSize: 13, color: PALETTE.secondary, marginBottom: 6, fontWeight: 700 },
  input: { width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${PALETTE.secondary}`, boxSizing: 'border-box', fontSize: 14, color: PALETTE.text },
  primaryBtn: { background: PALETTE.accent, color: PALETTE.white, border: 'none', padding: '12px 16px', borderRadius: 10, cursor: 'pointer', fontWeight: 800, fontSize: 15 },
  ghostBtn: { background: 'transparent', color: PALETTE.secondary, border: `1px solid rgba(0,0,0,0.06)`, padding: '8px 12px', borderRadius: 10, cursor: 'pointer' },
  small: { fontSize: 13, color: PALETTE.muted },
};

// Petite base de recettes locales
const RECIPES = [
  { id: 'r1', name: 'Bouillie de Manioc (portion)', type: 'Breakfast', tags: ['manioc', 'energy'], kcal: 250, ingredients: [{name:'Farine de manioc', qty:100, unit:'g'}] },
  { id: 'r2', name: 'Bouillie de Maïs (sans sucre)', type: 'Breakfast', tags: ['maïs', 'light'], kcal: 200, ingredients: [{name:'Farine de maïs', qty:80, unit:'g'}] },
  { id: 'r3', name: 'Légumes sautés locaux', type: 'Lunch', tags: ['veg', 'vitamines'], kcal: 180, ingredients: [{name:'Légumes mixtes', qty:200, unit:'g'}] },
  { id: 'r4', name: 'Poulet grillé local', type: 'Lunch', tags: ['proteine'], kcal: 320, ingredients: [{name:'Poulet', qty:150, unit:'g'}] },
  { id: 'r5', name: 'Purée patate douce', type: 'Dinner', tags: ['comfort'], kcal: 260, ingredients: [{name:'Patate douce', qty:200, unit:'g'}] },
  { id: 'r6', name: 'Salade pour diabète', type: 'Dinner', tags: ['light', 'diabete'], kcal: 120, ingredients: [{name:'Concombre', qty:100, unit:'g'}] },
  { id: 'r7', name: 'Jus naturel sans sucre', type: 'Snack', tags: ['drink'], kcal: 90, ingredients: [{name:'Fruit local', qty:150, unit:'g'}] },
];

// Helpers légers
function calcBMI(weightKg, heightCm) { if (!weightKg || !heightCm) return null; const h = heightCm/100; return +(weightKg/(h*h)).toFixed(1); }
function calcBMR(sex, weightKg, heightCm, age) { if (!weightKg||!heightCm||!age) return null; if (sex==='Femme') return Math.round(10*weightKg + 6.25*heightCm - 5*age -161); return Math.round(10*weightKg + 6.25*heightCm -5*age +5); }
function activityFactor(level){ if (level==='Sédentaire') return 1.2; if (level==='Active') return 1.725; return 1.55; }
function recommendCalories(bmr, activity, objective){ if(!bmr) return null; const base = Math.round(bmr*activityFactor(activity)); if(objective==='Perdre du poids') return Math.round(base-300); if(objective==='Grossesse / Allaitement') return Math.round(base+300); return base; }

function pickPlan({ regime }){
  const byRegime = RECIPES.filter(r => regime==='Aucun' || r.tags.includes(regime.toLowerCase()) || r.name.toLowerCase().includes(regime.toLowerCase()));
  const candidates = byRegime.length ? byRegime : RECIPES;
  const breakfast = candidates.find(r=>r.type==='Breakfast')||candidates[0];
  const lunch = candidates.find(r=>r.type==='Lunch')||candidates[0];
  const dinner = candidates.find(r=>r.type==='Dinner')||candidates[0];
  const snack = candidates.find(r=>r.type==='Snack')||null;
  return { breakfast, lunch, dinner, snack };
}

async function simulateAI(form){ await new Promise(r=>setTimeout(r,600+Math.random()*600)); const bmi=calcBMI(form.poids, form.taille); const bmr=calcBMR(form.sexe, form.poids, form.taille, form.age); const kcal = recommendCalories(bmr, form.activite, form.objectif); const plan = pickPlan({ regime: form.regime }); return { meta:{bmi,bmr,kcal}, plan, generatedAt:new Date().toISOString() }; }

export default function NutritionAssistantPublic({ onClose }){
  const [form,setForm]=useState({ age:30, sexe:'Homme', poids:70, taille:170, activite:'Modérée', objectif:'Manger équilibré', regime:'Aucun', preference:'', membres:1, planDays:1 });
  const [loading,setLoading]=useState(false); const [result,setResult]=useState(null); const [history,setHistory]=useState(()=>{ try{ return JSON.parse(localStorage.getItem('gala_nutri_pub_hist')||'[]'); }catch(e){return[];} }); const [showAdvanced,setShowAdvanced]=useState(false);
  useEffect(()=>{ localStorage.setItem('gala_nutri_pub_hist', JSON.stringify(history)); },[history]);
  const isMobile = useMemo(()=>typeof window!=='undefined' && window.innerWidth<820,[]);
  function update(k,v){ setForm(f=>({...f,[k]:v})); }
  function applyPreset(key){ if(key==='family') setForm(f=>({...f,membres:5,planDays:7,objectif:'Manger équilibré'})); if(key==='student') setForm(f=>({...f,membres:1,planDays:7,objectif:'Dépenser moins'})); if(key==='pregnancy') setForm(f=>({...f,objectif:'Grossesse / Allaitement',regime:'Aucun'})); }
  async function handleGenerate(e){ e&&e.preventDefault(); setLoading(true); try{ const res = await simulateAI(form); setResult(res); setHistory(h=>[{id:Date.now(),createdAt:new Date().toISOString(),meta:res.meta,plan:res.plan},...h].slice(0,10)); }finally{ setLoading(false); } }
  function clearAll(){ setResult(null); setHistory([]); localStorage.removeItem('gala_nutri_pub_hist'); }

  // Export PDF via printable HTML (browser print to PDF)
  function exportToPDF(){ if(!result){ alert('Génère d\'abord un plan avant d\'exporter.'); return; }
    // Build printable HTML
    const title = 'Plan nutritionnel — GALA';
    const date = new Date(result.generatedAt).toLocaleString();
    const inputs = `Âge: ${form.age} ans
Sexe: ${form.sexe}
Objectif: ${form.objectif}
Régime: ${form.regime}
Préférences: ${form.preference || 'Aucune'}
Foyer: ${form.membres} personne(s) — ${form.planDays} jour(s)`;
    const summary = `Calories estimées: ${result.meta.kcal || '—'} kcal/j — IMC: ${result.meta.bmi || '—'} — BMR: ${result.meta.bmr || '—'} kcal`;

    const meals = [
      { label: 'Petit-déjeuner', item: result.plan.breakfast },
      { label: 'Déjeuner', item: result.plan.lunch },
      { label: 'Dîner', item: result.plan.dinner },
      { label: 'Snack', item: result.plan.snack },
    ];

    const shopping = [];
    // aggregate ingredients simple
    const multiply = (form.membres || 1) * (form.planDays || 1);
    meals.forEach(m => { if(m.item && m.item.ingredients) m.item.ingredients.forEach(ing => { const found = shopping.find(s=>s.name===ing.name); if(found) found.qty += ing.qty * multiply; else shopping.push({ name: ing.name, qty: ing.qty * multiply, unit: ing.unit }); }); });

    const html = `
      <html>
        <head>
          <meta charset="utf-8" />
          <title>${title}</title>
          <style>
            body{ font-family: Arial, Helvetica, sans-serif; color:#072b27; margin:24px; }
            h1{ color: ${PALETTE.secondary}; }
            .muted{ color: ${PALETTE.muted}; }
            .section{ margin-top: 18px; }
            .box{ border:1px solid rgba(0,0,0,0.06); padding:12px; border-radius:8px; background: #fff; }
            .meal{ margin-top:8px; }
            .meal-title{ font-weight:700; }
            table{ width:100%; border-collapse: collapse; margin-top:8px; }
            th, td{ text-align:left; padding:8px; border-bottom:1px solid rgba(0,0,0,0.05); }
            @media print { .no-print{ display:none; } }
          </style>
        </head>
        <body>
          <header>
            <h1>GALA — Assistant Nutritionnel</h1>
            <div class="muted">${date}</div>
          </header>

          <div class="section box">
            <h2 style="margin:0 0 8px 0;">Résumé du profil</h2>
            <pre style="margin:0; font-family:inherit;">${inputs}</pre>
          </div>

          <div class="section box">
            <h2 style="margin:0 0 8px 0;">Résumé nutritionnel</h2>
            <div>${summary}</div>
          </div>

          <div class="section box">
            <h2 style="margin:0 0 8px 0;">Plan de repas</h2>
            ${meals.map(m=>`<div class="meal"><div class="meal-title">${m.label}</div><div>${m.item ? `${m.item.name} — env. ${m.item.kcal || '—'} kcal` : 'Aucune suggestion'}</div></div>`).join('')}
          </div>

          <div class="section box">
            <h2 style="margin:0 0 8px 0;">Liste de courses (estimation)</h2>
            ${shopping.length ? `<table><thead><tr><th>Ingrédient</th><th>Quantité</th></tr></thead><tbody>${shopping.map(s=>`<tr><td>${s.name}</td><td>${Math.round(s.qty)} ${s.unit}</td></tr>`).join('')}</tbody></table>` : '<div>Aucun ingrédient calculé.</div>'}
          </div>

          <div class="section muted">Ce document est une estimation générée pour la démonstration. Pour un suivi médical personnalisé, consultez un professionnel de santé.</div>

          <div class="no-print" style="margin-top:18px;"><button onclick="window.print()" style="padding:8px 12px;background:${PALETTE.accent};color:#fff;border:none;border-radius:6px;cursor:pointer;">Imprimer / Enregistrer en PDF</button></div>
        </body>
      </html>
    `;

    // Open printable window
    const win = window.open('', '_blank', 'width=900,height=700');
    if (!win) { alert('Impossible d\'ouvrir la fenêtre d\'impression. Vérifie les pop-ups.'); return; }
    win.document.open(); win.document.write(html); win.document.close();
    // wait for content to render then trigger print
    win.focus();
    setTimeout(()=>{ try{ win.print(); }catch(e){ console.warn(e); } }, 600);
  }

  return (
    <div style={styles.overlay} role="dialog" aria-modal="true">
      <div style={styles.modal}>
        <div style={styles.nav}>
          <div style={{ display:'flex', gap:12, alignItems:'center' }}>
            <div style={{ width:40, height:40, borderRadius:8, background:PALETTE.primary, display:'grid', placeItems:'center', color:PALETTE.secondary, fontWeight:900 }}>G</div>
            <div>
              <div style={{ fontSize:16, fontWeight:800 }}>Assistant Nutritionnel GALA</div>
              <div style={{ fontSize:12, opacity:0.9 }}>Conseils locaux simples</div>
            </div>
          </div>

          <div style={{ display:'flex', gap:8, alignItems:'center' }}>
            <button onClick={() => applyPreset('family')} style={{  ...styles.ghostBtn, background:'transparent', color:PALETTE.white}}>Famille</button>
            <button onClick={() => applyPreset('student')} style={{ ...styles.ghostBtn, padding:'8px 10px', color:PALETTE.white }}>Étudiant</button>
            <button onClick={() => applyPreset('pregnancy')} style={{ ...styles.ghostBtn, padding:'8px 10px', color:PALETTE.white }}>Grossesse</button>
            <button onClick={onClose} style={{ ...styles.ghostBtn, background:'transparent', color:PALETTE.white, border:'1px solid rgba(255,255,255,0.12)' }}>Fermer</button>
          </div>
        </div>

        <div style={{ ...styles.body, ...(isMobile?styles.bodyMobile:{}) }}>
          <div>
            <div style={{ ...styles.card }}>
              <div style={{ fontSize:15, fontWeight:800, color:PALETTE.secondary }}>Démarrer (rapide)</div>
              <p style={{ marginTop:8, marginBottom:12, color:PALETTE.muted }}>Remplis seulement les champs nécessaires. Les détails techniques sont cachés.</p>

              <form onSubmit={handleGenerate} style={{ display:'grid', gap:10 }}>
                <div>
                  <label style={styles.label}>Âge</label>
                  <input style={styles.input} type="number" min={1} value={form.age} onChange={e=>update('age',Number(e.target.value))} />
                </div>

                <div>
                  <label style={styles.label}>Sexe</label>
                  <select style={styles.input} value={form.sexe} onChange={e=>update('sexe',e.target.value)}>
                    <option>Homme</option>
                    <option>Femme</option>
                  </select>
                </div>

                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                  <div>
                    <label style={styles.label}>Poids (kg)</label>
                    <input style={styles.input} type="number" min={20} value={form.poids} onChange={e=>update('poids',Number(e.target.value))} />
                  </div>
                  <div>
                    <label style={styles.label}>Taille (cm)</label>
                    <input style={styles.input} type="number" min={80} value={form.taille} onChange={e=>update('taille',Number(e.target.value))} />
                  </div>
                </div>

                <div>
                  <label style={styles.label}>Niveau d'activité</label>
                  <select style={styles.input} value={form.activite} onChange={e=>update('activite',e.target.value)}>
                    <option>Sédentaire</option>
                    <option>Modérée</option>
                    <option>Active</option>
                  </select>
                </div>

                <div>
                  <label style={styles.label}>Objectif</label>
                  <select style={styles.input} value={form.objectif} onChange={e=>update('objectif',e.target.value)}>
                    <option>Manger équilibré</option>
                    <option>Perdre du poids</option>
                    <option>Grossesse / Allaitement</option>
                    <option>Diabète</option>
                  </select>
                </div>

                <div>
                  <label style={styles.label}>Régime / Restrictions</label>
                  <select style={styles.input} value={form.regime} onChange={e=>update('regime',e.target.value)}>
                    <option>Aucun</option>
                    <option>Sans sucre</option>
                    <option>Diabète</option>
                    <option>Végétarien</option>
                  </select>
                </div>

                <div>
                  <label style={styles.label}>Préférences (facultatif)</label>
                  <input style={styles.input} type="text" value={form.preference} onChange={e=>update('preference',e.target.value)} placeholder="ex: manioc, poisson" />
                </div>

                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <button type="submit" style={styles.primaryBtn} disabled={loading}>{loading? 'Génération...' : 'Obtenir mes suggestions'}</button>
                  <button type="button" onClick={()=>setShowAdvanced(a=>!a)} style={styles.ghostBtn}>{showAdvanced? 'Masquer Avancé' : 'Afficher Avancé'}</button>
                  <button type="button" onClick={clearAll} style={styles.ghostBtn}>Réinitialiser</button>
                </div>

                {showAdvanced && (
                  <div style={{ marginTop:8, padding:10, borderRadius:8, background:'rgba(0,0,0,0.03)' }}>
                    <div style={{ fontWeight:800, color:PALETTE.secondary, marginBottom:6 }}>Options avancées (facultatif)</div>
                    <div style={{ display:'grid', gap:8 }}>
                      <div>
                        <label style={styles.label}>Nombre de personnes</label>
                        <input style={styles.input} type="number" min={1} value={form.membres} onChange={e=>update('membres',Number(e.target.value))} />
                      </div>
                      <div>
                        <label style={styles.label}>Durée du plan (jours)</label>
                        <select style={styles.input} value={form.planDays||1} onChange={e=>update('planDays',Number(e.target.value))}>
                          <option value={1}>1 jour</option>
                          <option value={7}>7 jours</option>
                        </select>
                      </div>
                      <div style={{ fontSize:13, color:PALETTE.muted }}>Les détails techniques (BMR, IMC) sont montrés après génération si souhaité.</div>
                    </div>
                  </div>
                )}

              </form>
            </div>

            <div style={{ marginTop:10, display:'flex', gap:8 }}>
              <div style={{ padding:10, borderRadius:8, background:'rgba(0,0,0,0.03)' }}>
                <div style={{ fontWeight:800, color:PALETTE.secondary }}>Sécurité</div>
                <div style={{ color:PALETTE.muted, fontSize:13 }}>Les données restent sur ton appareil (mode démonstration).</div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ ...styles.card }}>
              {!result ? (
                <div>
                  <div style={{ fontSize:15, fontWeight:800, color:PALETTE.secondary }}>Résultat</div>
                  <p style={{ color:PALETTE.muted }}>Aucune suggestion générée — complète le formulaire et clique sur <strong>Obtenir mes suggestions</strong>.</p>
                </div>
              ) : (
                <div>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <div>
                      <div style={{ fontSize:15, fontWeight:800, color:PALETTE.secondary }}>Plan généré</div>
                      <div style={{ color:PALETTE.muted, fontSize:13 }}>{new Date(result.generatedAt).toLocaleString()}</div>
                    </div>
                    <div style={{ display:'flex', gap:8 }}>
                     
                      <button onClick={exportToPDF} style={{ ...styles.primaryBtn, background: PALETTE.secondary }}>Exporter en PDF</button>
                      
                    </div>
                  </div>

                  <div style={{ marginTop:12, display:'grid', gap:10 }}>
                    {['breakfast','lunch','dinner'].map(k=>{
                      const r = result.plan[k];
                      return (
                        <div key={k} style={{ padding:10, borderRadius:8, background:'rgba(0,0,0,0.02)' }}>
                          <div style={{ fontWeight:800 }}>{k==='breakfast' ? 'Petit-déjeuner' : k==='lunch' ? 'Déjeuner' : 'Dîner'}</div>
                          <div style={{ marginTop:6, fontWeight:700 }}>{r?.name || 'Suggestion non disponible'}</div>
                          <div style={{ marginTop:6, color:PALETTE.muted }}>{r ? `Est. ${r.kcal} kcal — ingrédients locaux` : ''}</div>
                        </div>
                      );
                    })}

                    <div style={{ padding:10, borderRadius:8, background:'rgba(0,0,0,0.02)' }}>
                      <div style={{ fontWeight:800 }}>Snack</div>
                      <div style={{ marginTop:6, fontWeight:700 }}>{result.plan.snack?.name || 'Aucun'}</div>
                    </div>

                    <details style={{ marginTop:6 }}>
                      <summary style={{ cursor:'pointer', fontWeight:800, color:PALETTE.secondary }}>Détails nutritionnels (optionnel)</summary>
                      <div style={{ marginTop:8 }}>
                        <div style={{ color:PALETTE.muted }}>IMC estimé: {result.meta.bmi ?? '—'}</div>
                        <div style={{ color:PALETTE.muted, marginTop:4 }}>BMR estimé: {result.meta.bmr ?? '—'} kcal</div>
                        <div style={{ color:PALETTE.muted, marginTop:4 }}>Calories recommandées: {result.meta.kcal ?? '—'} kcal/jour</div>
                        <div style={{ marginTop:8, color:PALETTE.muted, fontSize:13 }}>Ces valeurs sont des estimations à titre informatif uniquement.</div>
                      </div>
                    </details>

                    <div style={{ marginTop:8 }}>
                      <div style={{ fontWeight:800, color:PALETTE.secondary }}>Dernières suggestions</div>
                      <div style={{ marginTop:8, display:'grid', gap:6 }}>
                        {history.map(h=> (
                          <div key={h.id} style={{ padding:8, borderRadius:8, background:'rgba(0,0,0,0.02)' }}>
                            <div style={{ fontSize:13, fontWeight:700 }}>{new Date(h.createdAt).toLocaleString()}</div>
                            <div style={{ fontSize:13, color:PALETTE.muted }}>{h.meta.kcal ? `${h.meta.kcal} kcal/j` : '—'}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop:10, display:'flex', gap:8 }}>
              <div style={{ padding:10, borderRadius:8, background:'rgba(0,0,0,0.03)' }}>
                <div style={{ fontWeight:800, color:PALETTE.secondary }}>Astuce</div>
                <div style={{ color:PALETTE.muted, fontSize:13 }}>Indique tes ingrédients préférés pour améliorer la pertinence.</div>
              </div>
              <div style={{ padding:10, borderRadius:8, background:'rgba(0,0,0,0.03)' }}>
                <div style={{ fontWeight:800, color:PALETTE.secondary }}>Confiance</div>
                <div style={{ color:PALETTE.muted, fontSize:13 }}>Ces recommandations sont une démonstration — consulte un professionnel pour un suivi personnalisé.</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
