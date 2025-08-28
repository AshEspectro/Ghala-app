import React, { useEffect, useMemo, useState } from 'react';

/**
 * GALA – Boutique UX (maquette visuelle)
 * Single-file React component for Vite with INLINE CSS only.
 * Implements the requested UX: header with search+tags, categories, hero banner,
 * product grid with badges, quick view, product detail, favorites, cart side panel,
 * checkout (3 steps), recommendations, trust labels, and simple personalization.
 *
 * Palette & Style Guide
 * - Primary:  #d5cdc2 (soft neutral background)
 * - Secondary:#005c37 (deep green)
 * - Accent:   #6f951a (vivid green for CTAs/badges)
 * - Typography: Bemirs (headlines) + Helvetica (UI text)
 * - Tone: minimal, clean, premium yet accessible
 *
 * HOW TO RUN
 * 1) `npm create vite@latest gala-shop -- --template react`
 * 2) Replace `src/App.jsx` with this file content.
 * 3) Create `public/shop.json` with the JSON at the bottom of this file (search `// === shop.json`).
 * 4) `npm install` then `npm run dev`.
 */

/********************* THEME *********************/
const THEME = {
  primary: '#d5cdc2',
  secondary: '#005c37',
  accent: '#6f951a',
  ink: '#1a1d1b',
  inkMuted: '#4a514b',
  card: '#ebe6de',
  white: '#ffffff',
};

const fonts = `
  @font-face {
    font-family: 'Bemirs';
    src: local('Bemirs'); /* fallback to local if installed */
    font-weight: 700;
  }
  :root{ --p:${THEME.primary}; --s:${THEME.secondary}; --a:${THEME.accent}; --ink:${THEME.ink}; --inkm:${THEME.inkMuted}; --card:${THEME.card}; --w:${THEME.white}; }
  *{ box-sizing: border-box }
  html, body, #root { height:100% }
  body { margin:0; font-family: Helvetica, Arial, sans-serif; color: var(--ink); background: var(--p); }
  h1,h2,h3,h4,h5 { font-family: Bemirs, Helvetica, Arial, sans-serif; margin:0 }
  .container { max-width: 1200px; margin: 0 auto; padding: 0 16px }
  .hide-sm { display:block }
  @media (max-width: 980px){ .hide-sm { display:none } }
`;

/********************* INLINE STYLE OBJECTS *********************/
const S = {
  app: { minHeight:'100vh', display:'flex', flexDirection:'column' },
  header: { position:'sticky', top:0, zIndex:50, backdropFilter:'saturate(140%) blur(6px)', background:'rgba(213,205,194,0.8)', borderBottom:'1px solid rgba(0,0,0,0.06)' },
  headerInner: { display:'grid', gridTemplateColumns:'auto 1fr auto', gap:12, alignItems:'center', padding:'12px 0' },
  logo: { display:'flex', alignItems:'center', gap:10, cursor:'pointer' },
  logoMark: { width:36, height:36, borderRadius:10, background: THEME.secondary, display:'inline-block' },
  searchWrap: { display:'grid', gap:8 },
  searchBar: { display:'grid', gridTemplateColumns:'auto 1fr auto', alignItems:'center', gap:8, background: THEME.white, border:'1px solid rgba(0,0,0,0.08)', borderRadius:14, padding:'10px 12px' },
  searchInput: { border:'none', outline:'none', fontSize:14, background:'transparent' },
  tagRow: { display:'flex', gap:8, flexWrap:'wrap' },
  tag: { fontSize:12, padding:'6px 10px', borderRadius:999, border:'1px solid rgba(0,0,0,0.12)', background:'#f4f1ec', cursor:'pointer' },
  icons: { display:'flex', gap:10, alignItems:'center' },
  iconBtn: { width:38, height:38, borderRadius:10, border:'1px solid rgba(0,0,0,0.12)', background:'#f4f1ec', display:'grid', placeItems:'center', cursor:'pointer', position:'relative' },
  badge: { position:'absolute', top:-6, right:-6, background: THEME.accent, color:'#fff', fontSize:10, lineHeight:'16px', width:16, height:16, textAlign:'center', borderRadius:999 },

  nav: { borderBottom:'1px solid rgba(0,0,0,0.06)', background:'#efe9e0' },
  navInner: { display:'flex', gap:10, overflowX:'auto', padding:'8px 0' },
  navItem: (active)=>({ padding:'8px 12px', borderRadius:999, border: '1px solid rgba(0,0,0,0.12)', background: active? THEME.secondary: '#f7f3ec', color: active? '#fff':'#1a1d1b', whiteSpace:'nowrap', cursor:'pointer' }),

  hero: { background:'linear-gradient(180deg, #efe9e0, #e3dccf)', padding:'28px 0', borderBottom:'1px solid rgba(0,0,0,0.06)' },
  heroCard: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, background: THEME.card, borderRadius:20, padding:16, border:'1px solid rgba(0,0,0,0.08)' },
  heroImg: { width:'100%', height:260, objectFit:'cover', borderRadius:16 },
  cta: { display:'inline-flex', alignItems:'center', gap:8, padding:'12px 16px', borderRadius:12, border: '1px solid rgba(0,0,0,0.12)', background: THEME.accent, color:'#fff', fontWeight:700, cursor:'pointer' },
  ctaGhost: { display:'inline-flex', alignItems:'center', gap:8, padding:'10px 14px', borderRadius:12, border: '1px dashed rgba(0,0,0,0.2)', background:'transparent', color:THEME.secondary, fontWeight:700, cursor:'pointer' },

  grid: { display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:16, padding:'20px 0' },
  card: { background: THEME.white, border:'1px solid rgba(0,0,0,0.08)', borderRadius:16, overflow:'hidden', display:'grid', gridTemplateRows:'auto 1fr auto' },
  cardImg: { width:'100%', height:180, objectFit:'cover' },
  cardBody: { padding:12, display:'grid', gap:6 },
  stock: (low)=>({ fontSize:12, color: low? '#8a3a00': THEME.secondary }),
  addBtn: { margin:12, marginTop:0, borderRadius:12, padding:'10px 14px', border:'1px solid rgba(0,0,0,0.12)', background: THEME.secondary, color:'#fff', cursor:'pointer', fontWeight:700 },

  trust: { display:'flex', gap:12, flexWrap:'wrap', padding:'12px 0' },
  trustBadge: { padding:'8px 10px', borderRadius:12, border:'1px solid rgba(0,0,0,0.12)', background:'#f7f3ec', fontSize:12 },

  footer: { marginTop:'auto', padding:'24px 0', borderTop:'1px solid rgba(0,0,0,0.08)', background:'#efe9e0', color:THEME.inkMuted },

  // Drawer / Modal
  overlay: { position:'fixed', inset:0, background:'rgba(0,0,0,0.35)', display:'grid', placeItems:'center', zIndex:60 },
  sheet: { position:'fixed', top:0, right:0, height:'100%', width:'min(420px, 92vw)', background: THEME.white, borderLeft:'1px solid rgba(0,0,0,0.08)', boxShadow:'-10px 0 30px rgba(0,0,0,0.15)', zIndex:70, display:'flex', flexDirection:'column' },
  modal: { width:'min(960px, 96vw)', background: THEME.white, borderRadius:16, border:'1px solid rgba(0,0,0,0.08)', overflow:'hidden' },

  // Responsive helpers
  responsive: `@media (max-width: 980px){
    .__heroCard { grid-template-columns: 1fr !important }
    .__grid { grid-template-columns: repeat(2, 1fr) !important }
  }
  @media (max-width: 640px){
    .__grid { grid-template-columns: 1fr !important }
  }`
};

/********************* FAKE API *********************/
class ShopAPI {
  static KEY = 'gala_shop_v1';
  static async boot(){
    const inLS = localStorage.getItem(ShopAPI.KEY);
    if (inLS) return JSON.parse(inLS);
    try{
      const r = await fetch('/shop.json');
      const data = await r.json();
      localStorage.setItem(ShopAPI.KEY, JSON.stringify(data));
      return data;
    }catch(e){
      const data = { products:[], categories:[], favorites:[], cart:[], profile:null }; 
      localStorage.setItem(ShopAPI.KEY, JSON.stringify(data));
      return data;
    }
  }
  static read(){ return JSON.parse(localStorage.getItem(ShopAPI.KEY)||'{}'); }
  static write(db){ localStorage.setItem(ShopAPI.KEY, JSON.stringify(db)); return db; }
  static list(){ return ShopAPI.read().products; }
  static cats(){ return ShopAPI.read().categories; }
  static favs(){ return ShopAPI.read().favorites || []; }
  static toggleFav(id){ const db=ShopAPI.read(); const f=new Set(db.favorites||[]); f.has(id)?f.delete(id):f.add(id); db.favorites=[...f]; ShopAPI.write(db); return db.favorites; }
  static cart(){ return ShopAPI.read().cart || []; }
  static addToCart(id, qty=1){ const db=ShopAPI.read(); db.cart=db.cart||[]; const it=db.cart.find(x=>x.id===id); if(it) it.qty+=qty; else db.cart.push({ id, qty }); ShopAPI.write(db); return db.cart; }
  static setQty(id, qty){ const db=ShopAPI.read(); db.cart=db.cart||[]; const it=db.cart.find(x=>x.id===id); if(it){ it.qty=Math.max(1, qty); } ShopAPI.write(db); return db.cart; }
  static remove(id){ const db=ShopAPI.read(); db.cart=(db.cart||[]).filter(x=>x.id!==id); ShopAPI.write(db); return db.cart; }
  static emptyCart(){ const db=ShopAPI.read(); db.cart=[]; ShopAPI.write(db); }
}

/********************* SMALL ATOMS *********************/
const Icon = ({ name }) => {
  const map = { search:'🔎', cart:'🛒', heart:'❤️', user:'👤', star:'⭐', badge:'✅', truck:'🚚', shield:'🛡️', leaf:'🍃', spark:'✨' };
  return <span aria-hidden>{map[name]||'⬤'}</span>;
};
const Button = ({ ghost=false, style, children, ...rest }) => (<button {...rest} style={{ ...(ghost? { ...S.ctaGhost, padding:'10px 14px' } : S.cta), ...(style||{}) }}>{children}</button>);

/********************* HEADER *********************/
function Header({ q, setQ, tags, onPickTag, cartQty, onOpenCart, favCount }){
  const [suggest, setSuggest] = useState([]);
  const change = (v)=>{ setQ(v); if (!v) return setSuggest([]); const items = ShopAPI.list().filter(p => p.name.toLowerCase().includes(v.toLowerCase())).slice(0,5); setSuggest(items); };
  return (
    <header style={S.header}>
      <style>{fonts}</style>
      <div className="container" style={S.headerInner}>
        <div style={S.logo} onClick={()=>location.reload()}>
          <span style={S.logoMark} />
          <div>
            <div style={{ fontFamily:'Bemirs, Helvetica', fontSize:18 }}>GALA</div>
            <div style={{ fontSize:12, color: THEME.inkMuted }}>Bien-être & confiance</div>
          </div>
        </div>
        <div style={S.searchWrap}>
          <div style={S.searchBar}>
            <Icon name="search" />
            <input value={q} onChange={(e)=>change(e.target.value)} placeholder="Rechercher produits, tags…" style={S.searchInput} />
            <Button ghost onClick={()=>setSuggest([])}>Rechercher</Button>
          </div>
          <div style={S.tagRow}>
            {tags.map((t,i)=> <span key={i} style={S.tag} onClick={()=>onPickTag(t)}>{t}</span>)}
          </div>
          {suggest.length>0 && (
            <div style={{ position:'absolute', marginTop:2, background:'#fff', border:'1px solid rgba(0,0,0,0.08)', borderRadius:12, overflow:'hidden', boxShadow:'0 10px 30px rgba(0,0,0,0.12)' }}>
              {suggest.map(s => (
                <div key={s.id} style={{ padding:'10px 12px', cursor:'pointer' }} onClick={()=>{ setQ(s.name); setSuggest([]); }}>
                  {s.name}
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={S.icons}>
          <div style={S.iconBtn} title="Favoris">
            <Icon name="heart" />
            {favCount>0 && <span style={S.badge}>{favCount}</span>}
          </div>
          <div style={S.iconBtn} title="Mon compte">
            <Icon name="user" />
          </div>
          <div style={S.iconBtn} title="Panier" onClick={onOpenCart}>
            <Icon name="cart" />
            {cartQty>0 && <span style={S.badge}>{cartQty}</span>}
          </div>
        </div>
      </div>
    </header>
  );
}

/********************* NAV *********************/
function Nav({ cats, current, setCurrent }){
  return (
    <div style={S.nav}>
      <div className="container" style={S.navInner}>
        {['Recommandés', ...cats].map(c => (
          <div key={c} style={S.navItem(current===c)} onClick={()=>setCurrent(c)}>{c}</div>
        ))}
      </div>
    </div>
  );
}

/********************* HERO *********************/
function Hero({ onExplore }){
  return (
    <section style={S.hero}>
      <div className="container __heroCard" style={S.heroCard}>
        <div style={{ display:'grid', gap:12 }}>
          <h1 style={{ fontSize:32, lineHeight:1.1 }}>Mangez mieux, vivez serein.</h1>
          <p style={{ color: THEME.inkMuted, margin:0 }}>Des produits certifiés, locaux et responsables. Découvrez nos paniers thématiques adaptés à votre quotidien.</p>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
            <Button onClick={onExplore}><Icon name="spark"/>Découvrir nos paniers</Button>
            <Button ghost><Icon name="leaf"/>Voir les produits bio</Button>
          </div>
          <div style={S.trust}>
            <div style={S.trustBadge}><Icon name="badge"/> Certifié GALA</div>
            <div style={S.trustBadge}><Icon name="shield"/> Paiement sécurisé</div>
            <div style={S.trustBadge}><Icon name="truck"/> Livraison 48h à Goma</div>
          </div>
        </div>
        <img style={S.heroImg} src="https://images.unsplash.com/photo-1542834369-f10ebf06d3cb?q=80&w=1400&auto=format&fit=crop" alt="Nature & bien-être" />
      </div>
    </section>
  );
}

/********************* PRODUCT GRID *********************/
function ProductGrid({ products, onQuick, onAdd, favs, onToggleFav }){
  return (
    <div className="container __grid" style={S.grid}>
      {products.map(p => (
        <div key={p.id} style={S.card}>
          <div style={{ position:'relative' }}>
            <img src={p.image} alt={p.name} style={S.cardImg} />
            {p.certified && (
              <div style={{ position:'absolute', top:8, left:8, background: THEME.accent, color:'#fff', padding:'6px 10px', borderRadius:999, fontSize:12 }}>Certifié</div>
            )}
            <div onClick={()=>onToggleFav(p.id)} title="Ajouter aux favoris" style={{ position:'absolute', top:8, right:8, background:'#fff', border:'1px solid rgba(0,0,0,0.1)', width:32, height:32, borderRadius:999, display:'grid', placeItems:'center', cursor:'pointer' }}>{(favs||[]).includes(p.id)?'💚':'🤍'}</div>
          </div>
          <div style={S.cardBody}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'start', gap:8 }}>
              <div style={{ fontWeight:700 }}>{p.name}</div>
              <div style={{ fontWeight:700 }}>${p.price.toFixed(2)}</div>
            </div>
            <div style={S.stock(p.stock<=5)}>{p.stock>5? 'En stock' : `Faible stock (${p.stock})`}</div>
            <div style={{ display:'flex', gap:8 }}>
              <Button style={{ flex:1 }} onClick={()=>onAdd(p.id)}><Icon name="cart"/> Ajouter</Button>
              <Button ghost onClick={()=>onQuick(p)}>Voir rapide</Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/********************* QUICK VIEW / PRODUCT DETAIL *********************/
function ProductModal({ p, onClose, onAdd }){
  const [qty, setQty] = useState(1);
  if (!p) return null;
  return (
    <div style={S.overlay} onClick={onClose}>
      <div style={S.modal} onClick={(e)=>e.stopPropagation()}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, padding:16 }}>
          <div style={{ display:'grid', gap:8 }}>
            <img src={p.image} alt={p.name} style={{ width:'100%', height:320, objectFit:'cover', borderRadius:12 }} />
            <div style={{ display:'flex', gap:8, overflowX:'auto' }}>
              {p.gallery?.map((g,i)=>(<img key={i} src={g} alt="" style={{ width:80, height:60, objectFit:'cover', borderRadius:8, border:'1px solid rgba(0,0,0,0.1)' }} />))}
            </div>
          </div>
          <div style={{ display:'grid', gap:10 }}>
            <h2 style={{ fontSize:24 }}>{p.name}</h2>
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              {p.certified && <span style={{ padding:'6px 10px', borderRadius:999, background: THEME.accent, color:'#fff', fontSize:12 }}>Certifié GALA</span>}
              <span title="Note" style={{ color:'#c79700' }}>{'⭐'.repeat(Math.round(p.rating))}</span>
            </div>
            <div style={{ fontSize:20, fontWeight:700 }}>${p.price.toFixed(2)}</div>
            <div style={{ color: THEME.inkMuted }}>Recevez en 2 jours à Goma</div>
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              <input type="number" min={1} value={qty} onChange={e=>setQty(parseInt(e.target.value||'1'))} style={{ width:80, padding:'10px 12px', borderRadius:12, border:'1px solid rgba(0,0,0,0.12)' }} />
              <Button onClick={()=>{ onAdd(p.id, qty); onClose(); }}><Icon name="cart"/> Ajouter au panier</Button>
            </div>
            <div style={{ borderTop:'1px solid rgba(0,0,0,0.08)', paddingTop:8 }}>
              <Tabs tabs={[
                { key:'desc', label:'Description', content: <p style={{ margin:0 }}>{p.description}</p> },
                { key:'ing', label:'Ingrédients & nutrition', content: <p style={{ margin:0 }}>{p.ingredients||'—'}</p> },
                { key:'prov', label:'Provenance', content: <p style={{ margin:0 }}>Produit par <b>{p.producer}</b> à {p.origin}. <br/> Notre équipe a vérifié le site de production.</p> },
                { key:'avis', label:'Avis', content: <Reviews reviews={p.reviews||[]} /> },
              ]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tabs({ tabs }){
  const [k, setK] = useState(tabs[0]?.key);
  const T = tabs.find(t=>t.key===k) || tabs[0];
  return (
    <div>
      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
        {tabs.map(t=> <div key={t.key} onClick={()=>setK(t.key)} style={{ padding:'8px 12px', borderRadius:999, border:'1px solid rgba(0,0,0,0.12)', cursor:'pointer', background: k===t.key? THEME.secondary:'#f7f3ec', color: k===t.key?'#fff':THEME.ink }}>{t.label}</div>)}
      </div>
      <div style={{ marginTop:8 }}>{T.content}</div>
    </div>
  );
}

function Reviews({ reviews }){
  if (!reviews?.length) return <div style={{ color: THEME.inkMuted }}>Pas encore d’avis</div>;
  return (
    <div style={{ display:'grid', gap:8 }}>
      {reviews.map((r,i)=> (
        <div key={i} style={{ border:'1px solid rgba(0,0,0,0.08)', borderRadius:12, padding:'8px 12px' }}>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <b>{r.author}</b>
            <span>{'⭐'.repeat(r.stars)}</span>
          </div>
          <div>{r.text}</div>
        </div>
      ))}
    </div>
  );
}

/********************* CART SHEET *********************/
function CartSheet({ open, onClose, cart, products, onSetQty, onRemove, onCheckout }){
  if (!open) return null;
  const items = cart.map(c => ({ ...c, product: products.find(p=>p.id===c.id) })).filter(x=>x.product);
  const total = items.reduce((a,b)=> a + b.product.price * b.qty, 0);
  const freeShipAt = 300; // $ threshold
  const missing = Math.max(0, freeShipAt - total);
  return (
    <div style={{ ...S.sheet }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:12, borderBottom:'1px solid rgba(0,0,0,0.08)' }}>
        <h3>Votre panier</h3>
        <button onClick={onClose} style={{ ...S.ctaGhost }}>Fermer</button>
      </div>
      <div style={{ padding:12, display:'grid', gap:8, overflowY:'auto' }}>
        {items.map(it => (
          <div key={it.id} style={{ display:'grid', gridTemplateColumns:'auto 1fr auto', gap:10, alignItems:'center', border:'1px solid rgba(0,0,0,0.08)', borderRadius:12, padding:8 }}>
            <img src={it.product.image} style={{ width:64, height:64, objectFit:'cover', borderRadius:10 }} />
            <div>
              <div style={{ fontWeight:700 }}>{it.product.name}</div>
              <div style={{ color: THEME.inkMuted }}>${(it.product.price*it.qty).toFixed(2)}</div>
            </div>
            <div style={{ display:'grid', gap:6, justifyItems:'end' }}>
              <input type="number" min={1} value={it.qty} onChange={e=>onSetQty(it.id, parseInt(e.target.value||'1'))} style={{ width:80, padding:'8px 10px', borderRadius:10, border:'1px solid rgba(0,0,0,0.12)' }} />
              <button onClick={()=>onRemove(it.id)} style={{ ...S.ctaGhost }}>Supprimer</button>
            </div>
          </div>
        ))}
        {items.length===0 && <div style={{ color: THEME.inkMuted }}>Votre panier est vide.</div>}
      </div>
      <div style={{ marginTop:'auto', padding:12, borderTop:'1px solid rgba(0,0,0,0.08)', display:'grid', gap:8 }}>
        <div style={{ color: THEME.secondary, fontWeight:700 }}>{missing>0? `Il vous manque $${missing.toFixed(2)} pour la livraison gratuite 🚚` : 'Livraison gratuite atteinte ! 🎉'}</div>
        <div style={{ display:'flex', justifyContent:'space-between' }}>
          <b>Total</b>
          <b>${total.toFixed(2)}</b>
        </div>
        <Button onClick={onCheckout} disabled={items.length===0}>Passer à la caisse</Button>
      </div>
    </div>
  );
}

/********************* CHECKOUT (3 steps) *********************/
function CheckoutModal({ open, onClose, onConfirm }){
  const [step, setStep] = useState(1);
  const [addr, setAddr] = useState({ name:'', phone:'', street:'', city:'Goma' });
  const [pay, setPay] = useState({ method:'mpesa', number:'' });
  if (!open) return null;
  return (
    <div style={S.overlay} onClick={onClose}>
      <div style={S.modal} onClick={(e)=>e.stopPropagation()}>
        <div style={{ padding:16, display:'grid', gap:12 }}>
          <h3>Checkout</h3>
          <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
            {['Adresse','Paiement','Confirmation'].map((label,i)=> (
              <span key={i} style={{ padding:'6px 10px', borderRadius:999, border:'1px solid rgba(0,0,0,0.12)', background: step===i+1? THEME.secondary:'#f7f3ec', color: step===i+1?'#fff':THEME.ink }}>{i+1}. {label}</span>
            ))}
          </div>
          {step===1 && (
            <div style={{ display:'grid', gap:8 }}>
              <input placeholder="Nom complet" value={addr.name} onChange={e=>setAddr({...addr, name:e.target.value})} style={inp()} />
              <input placeholder="Téléphone" value={addr.phone} onChange={e=>setAddr({...addr, phone:e.target.value})} style={inp()} />
              <input placeholder="Adresse" value={addr.street} onChange={e=>setAddr({...addr, street:e.target.value})} style={inp()} />
              <input placeholder="Ville" value={addr.city} onChange={e=>setAddr({...addr, city:e.target.value})} style={inp()} />
              <div style={{ display:'flex', gap:8 }}>
                <Button onClick={()=>setStep(2)}>Continuer</Button>
                <Button ghost onClick={onClose}>Annuler</Button>
              </div>
            </div>
          )}
          {step===2 && (
            <div style={{ display:'grid', gap:8 }}>
              <select value={pay.method} onChange={e=>setPay({ ...pay, method:e.target.value })} style={{ ...inp(), appearance:'none' }}>
                <option value="mpesa">M-Pesa</option>
                <option value="airtel">Airtel Money</option>
                <option value="card">Carte bancaire</option>
              </select>
              <input placeholder="Numéro / Référence" value={pay.number} onChange={e=>setPay({...pay, number:e.target.value})} style={inp()} />
              <div style={{ display:'flex', gap:8 }}>
                <Button onClick={()=>setStep(3)}>Payer</Button>
                <Button ghost onClick={()=>setStep(1)}>Retour</Button>
              </div>
            </div>
          )}
          {step===3 && (
            <div style={{ display:'grid', gap:8, placeItems:'center', textAlign:'center' }}>
              <div style={{ fontSize:48 }}>🎉</div>
              <div>Merci ! Votre commande est confirmée.</div>
              <Button onClick={()=>{ onConfirm(); onClose(); }}>Fermer</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const inp = ()=>({ padding:'10px 12px', borderRadius:12, border:'1px solid rgba(0,0,0,0.12)' });

/********************* RECOMMENDATIONS *********************/
function Recommendations({ base, all, onAdd, onQuick }){
  // naive: recommend items sharing the same category as first base item or top-rated
  const cat = base[0]?.category;
  const recos = (cat ? all.filter(p=>p.category===cat) : [...all]).sort((a,b)=> b.rating-a.rating).slice(0,8);
  return (
    <section className="container" style={{ padding:'8px 0 24px' }}>
      <h3>Recommandés pour vous</h3>
      <ProductGrid products={recos} onAdd={onAdd} onQuick={onQuick} favs={ShopAPI.favs()} onToggleFav={(id)=>ShopAPI.toggleFav(id)} />
    </section>
  );
}

/********************* ROOT APP *********************/
export default function Shop({ navigate }){
  const [boot, setBoot] = useState(false);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Recommandés');
  const [quick, setQuick] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [db, setDb] = useState({ products:[], categories:[] });
  const [favorites, setFavorites] = useState([]);

  useEffect(()=>{ (async()=>{ const data=await ShopAPI.boot(); setDb(data); setFavorites(ShopAPI.favs()); setBoot(true); })(); }, []);

  const products = useMemo(()=>{
    let list = db.products || [];
    if (cat && cat!=='Recommandés') list = list.filter(p=>p.category===cat);
    if (q) list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || (p.tags||[]).some(t=>t.toLowerCase().includes(q.toLowerCase())));
    return list;
  }, [db, q, cat]);

  const tags = ['sans gluten', 'bio', 'enfants', 'local', 'protéiné'];
  const onPickTag = (t)=> setQ(t);
  const onAdd = (id, qty=1)=>{ ShopAPI.addToCart(id, qty); setCartOpen(true); force(); };
  const onToggleFav = (id)=>{ const f=ShopAPI.toggleFav(id); setFavorites(f); };

  const force = ()=> setDb({ ...ShopAPI.read() });
  const cart = ShopAPI.cart();
  const cartQty = cart.reduce((a,b)=>a+b.qty,0);

  return (
    <div style={S.app}>
      <style>{S.responsive}</style>
      <Header q={q} setQ={setQ} tags={tags} onPickTag={onPickTag} cartQty={cartQty} onOpenCart={()=>setCartOpen(true)} favCount={favorites.length} />
      <Nav cats={db.categories||[]} current={cat} setCurrent={setCat} />
      <Hero onExplore={()=>setCat('Paniers thématiques')} />

      <section className="container" style={{ padding:'8px 0' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <h3>Produits {cat==='Recommandés'?'Recommandés':`· ${cat}`}</h3>
          <div className="hide-sm" style={{ color: THEME.inkMuted }}>Tri: Popularité</div>
        </div>
      </section>

      <ProductGrid products={products} onQuick={(p)=>setQuick(p)} onAdd={onAdd} favs={favorites} onToggleFav={onToggleFav} />

      <Recommendations base={products.slice(0,1)} all={db.products||[]} onAdd={onAdd} onQuick={(p)=>setQuick(p)} />

      

      {quick && <ProductModal p={quick} onClose={()=>setQuick(null)} onAdd={onAdd} />}
      <CartSheet open={cartOpen} onClose={()=>setCartOpen(false)} cart={cart} products={db.products} onSetQty={(id,qty)=>{ ShopAPI.setQty(id,qty); force(); }} onRemove={(id)=>{ ShopAPI.remove(id); force(); }} onCheckout={()=>{ setCartOpen(false); setCheckout(true); }} />
      <CheckoutModal open={checkout} onClose={()=>setCheckout(false)} onConfirm={()=>{ ShopAPI.emptyCart(); force(); }} />
    </div>
  );
}



