import React, { useEffect, useMemo, useState } from 'react';

export

/**
 * GALA – Espace Producteur
 * Single-file React component (inline CSS only) ready for Vite.
 * Features
 * - Login / Register with Email or Phone
 * - OTP validation for new accounts
 * - JWT-like session token (mocked) stored in localStorage
 * - Password reset (mock)
 * - Role support (producer/admin)
 * - Dashboard with:
 *   • Products CRUD (Add / Edit / Delete)
 *   • Certification submission per product + timeline tracking
 *   • Notifications center
 *   • Simple Messaging/Support thread
 *   • Sales stats (mini charts built with pure CSS)
 * - Fake database bootstrapped from /public/db.json then persisted in localStorage
 *
 * HOW TO USE WITH VITE
 * 1) Create a Vite React project: `npm create vite@latest gala-producer -- --template react`
 * 2) Replace `src/App.jsx` with this file content and ensure `main.jsx` renders <App />.
 * 3) Create `public/db.json` with the JSON provided at the bottom of this file (search for `// === db.json`)
 * 4) `npm install` then `npm run dev`.
 */

/********************* INLINE CSS *********************/
const S = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'stretch', background: '#0f1522' },
  leftPanel: { flex: 1, display: 'none', background: 'radial-gradient(1200px 600px at 20% 20%, #1b2340, #0f1522)', color: '#fff' },
  rightPanel: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', background: '#0f1522' },
  authCard: { width: '100%', maxWidth: 480, background: '#0b1220', border: '1px solid #1e2a4a', borderRadius: 16, padding: 24, color: '#e7ecff', boxShadow: '0 10px 30px rgba(0,0,0,0.35)' },
  h1: { fontSize: 28, margin: '0 0 12px', letterSpacing: 0.3 },
  h2: { fontSize: 16, margin: '0 0 16px', color: '#9fb0ff' },
  input: { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1px solid #2a3a66', outline: 'none', background: '#0f152a', color: '#e7ecff' },
  label: { display: 'block', fontSize: 12, color: '#9fb0ff', marginBottom: 8 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  btn: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '12px 16px', borderRadius: 12, border: '1px solid #2a3a66', background: 'linear-gradient(180deg, #243667, #1a2a52)', color: '#fff', cursor: 'pointer', fontWeight: 600 },
  btnGhost: { padding: '10px 14px', borderRadius: 10, border: '1px dashed #35539a', background: 'transparent', color: '#9fb0ff', cursor: 'pointer', fontWeight: 600 },
  link: { color: '#9fb0ff', textDecoration: 'underline', cursor: 'pointer' },
  muted: { color: '#9fb0ff', opacity: 0.8, fontSize: 12 },
  error: { color: '#ff8a8a', fontSize: 12, marginTop: 8 },
  success: { color: '#8affc1', fontSize: 12, marginTop: 8 },
  // Layout
  app: { minHeight: '100vh', display: 'grid', gridTemplateColumns: '260px 1fr', background: '#0b1220', color: '#e7ecff' },
  sidebar: { padding: 16, borderRight: '1px solid #1e2a4a', background: '#0f152a', position: 'sticky', top: 0, height: '100vh' },
  main: { padding: 20 },
  brand: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 },
  brandLogo: { width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg, #5b8cff, #7b61ff)', display: 'inline-block' },
  nav: { display: 'grid', gap: 8, marginTop: 12 },
  navItem: (active) => ({ padding: '10px 12px', borderRadius: 10, border: '1px solid ' + (active ? '#5b8cff' : '#1e2a4a'), background: active ? 'rgba(91,140,255,0.12)' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }),
  tag: { fontSize: 10, padding: '2px 6px', borderRadius: 6, border: '1px solid #2a3a66', color: '#9fb0ff' },
  section: { display: 'grid', gap: 16, marginBottom: 24 },
  card: { background: '#0f152a', border: '1px solid #1e2a4a', borderRadius: 16, padding: 16 },
  grid2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  grid3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 },
  table: { width: '100%', borderCollapse: 'separate', borderSpacing: 0 },
  th: { textAlign: 'left', fontSize: 12, color: '#9fb0ff', padding: '10px 8px', borderBottom: '1px solid #1e2a4a' },
  td: { padding: '10px 8px', borderBottom: '1px dashed #1e2a4a', fontSize: 14 },
  badge: (type) => ({ display: 'inline-block', padding: '4px 8px', borderRadius: 999, fontSize: 12, background: type === 'certified' ? 'rgba(138,255,193,0.12)' : type === 'rejected' ? 'rgba(255,138,138,0.12)' : 'rgba(255,216,130,0.12)', color: type === 'certified' ? '#8affc1' : type === 'rejected' ? '#ff8a8a' : '#ffd882', border: '1px solid ' + (type === 'certified' ? '#2a8060' : type === 'rejected' ? '#5c2a2a' : '#5c4a2a') }),
  rowActions: { display: 'flex', gap: 8 },
  pill: { fontSize: 12, border: '1px solid #2a3a66', padding: '6px 10px', borderRadius: 999, color: '#9fb0ff' },
  // Responsive helpers
  responsive: `@media (max-width: 980px) { .__grid2 { grid-template-columns: 1fr !important } .__grid3 { grid-template-columns: 1fr !important } .__app { grid-template-columns: 1fr !important } .__sidebar { height: auto !important; position: relative !important } }`,
};

/********************* UTILITIES *********************/
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const todayISO = () => new Date().toISOString();
const fakeJWT = (userId) => btoa(JSON.stringify({ sub: userId, iat: Date.now(), exp: Date.now() + 1000 * 60 * 60 * 24 * 7 }));
const parseJSON = (x, fallback) => { try { return JSON.parse(x); } catch { return fallback; } };

/********************* FAKE API *********************/
class FakeAPI {
  static LS_KEY = 'gala_db_v1';
  static async bootstrap() {
    const inLS = localStorage.getItem(FakeAPI.LS_KEY);
    if (inLS) return parseJSON(inLS, null);
    try {
      const res = await fetch('/db.json');
      const data = await res.json();
      localStorage.setItem(FakeAPI.LS_KEY, JSON.stringify(data));
      return data;
    } catch (e) {
      // fallback minimal db
      const data = {
        users: [],
        products: [],
        certifications: [],
        messages: [],
        sales: [],
        notifications: [],
      };
      localStorage.setItem(FakeAPI.LS_KEY, JSON.stringify(data));
      return data;
    }
  }
  static read() { return parseJSON(localStorage.getItem(FakeAPI.LS_KEY), {}); }
  static write(db) { localStorage.setItem(FakeAPI.LS_KEY, JSON.stringify(db)); return db; }

  // Auth
  static async register(payload) {
    const db = FakeAPI.read();
    if (db.users.some(u => u.email === payload.email || (payload.phone && u.phone === payload.phone))) {
      throw new Error('Un compte existe déjà avec cet email/téléphone.');
    }
    const newUser = { id: uid(), role: 'producer', verified: false, otp: String(Math.floor(100000 + Math.random() * 900000)), createdAt: todayISO(), ...payload };
    db.users.push(newUser);
    db.notifications.push({ id: uid(), userId: newUser.id, type: 'info', text: 'Bienvenue sur GALA ! Vérifiez votre compte avec l’OTP.', date: todayISO(), read: false });
    FakeAPI.write(db);
    return { user: { ...newUser, password: undefined, otp: undefined }, otp: newUser.otp };
  }
  static async verifyOTP(email, otp) {
    const db = FakeAPI.read();
    const user = db.users.find(u => u.email === email);
    if (!user) throw new Error('Utilisateur introuvable');
    if (user.otp !== otp) throw new Error('OTP invalide');
    user.verified = true; user.otp = null;
    FakeAPI.write(db);
    return { ok: true };
  }
  static async login(identifier, password) {
    const db = FakeAPI.read();
    const user = db.users.find(u => u.email === identifier || u.phone === identifier);
    if (!user) throw new Error('Identifiants invalides');
    if (user.password !== password) throw new Error('Mot de passe incorrect');
    if (!user.verified) throw new Error('Compte non vérifié. Veuillez valider via OTP.');
    const token = fakeJWT(user.id);
    localStorage.setItem('gala_token', token);
    localStorage.setItem('gala_user', JSON.stringify({ id: user.id }));
    return { token, user };
  }
  static logout() { localStorage.removeItem('gala_token'); localStorage.removeItem('gala_user'); }
  static session() {
    const token = localStorage.getItem('gala_token');
    const u = parseJSON(localStorage.getItem('gala_user'), null);
    if (!token || !u) return null;
    // naive exp check
    try { const payload = JSON.parse(atob(token)); if (payload.exp < Date.now()) { FakeAPI.logout(); return null; } } catch (e) { FakeAPI.logout(); return null; }
    const db = FakeAPI.read();
    const user = db.users.find(x => x.id === u.id);
    return user ? { token, user } : null;
  }
  static async requestPasswordReset(email) {
    const db = FakeAPI.read();
    const user = db.users.find(u => u.email === email);
    if (!user) throw new Error('Email inconnu');
    user.resetCode = String(Math.floor(100000 + Math.random() * 900000));
    FakeAPI.write(db);
    return { resetCode: user.resetCode };
  }
  static async resetPassword(email, resetCode, newPassword) {
    const db = FakeAPI.read();
    const user = db.users.find(u => u.email === email);
    if (!user || user.resetCode !== resetCode) throw new Error('Code invalide');
    user.password = newPassword;
    user.resetCode = null;
    FakeAPI.write(db);
    return { ok: true };
  }

  // Products
  static listProducts(userId) { return FakeAPI.read().products.filter(p => p.ownerId === userId); }
  static upsertProduct(userId, product) {
    const db = FakeAPI.read();
    if (!product.id) {
      product.id = uid();
      product.ownerId = userId;
      product.createdAt = todayISO();
      product.status = 'pending'; // pending | certified | rejected
      db.products.push(product);
    } else {
      const idx = db.products.findIndex(p => p.id === product.id && p.ownerId === userId);
      if (idx >= 0) db.products[idx] = { ...db.products[idx], ...product };
      else throw new Error('Produit introuvable');
    }
    FakeAPI.write(db);
    return product;
  }
  static deleteProduct(userId, productId) {
    const db = FakeAPI.read();
    db.products = db.products.filter(p => !(p.id === productId && p.ownerId === userId));
    FakeAPI.write(db);
    return { ok: true };
  }

  // Certification
  static submitCertification(userId, productId, payload) {
    const db = FakeAPI.read();
    const product = db.products.find(p => p.id === productId && p.ownerId === userId);
    if (!product) throw new Error('Produit introuvable');
    const step = { id: uid(), productId, userId, payload, status: 'received', history: [ { at: todayISO(), label: 'Demande reçue' } ], updatedAt: todayISO() };
    db.certifications.push(step);
    product.status = 'pending';
    db.notifications.push({ id: uid(), userId, type: 'info', text: `Certification soumise pour ${product.name}` , date: todayISO(), read: false });
    FakeAPI.write(db);
    return step;
  }
  static timeline(productId) { return FakeAPI.read().certifications.filter(c => c.productId === productId).sort((a,b)=> (a.updatedAt < b.updatedAt?1:-1)); }
  static adminProgress(productId, next) { // simulate admin advancing steps
    const db = FakeAPI.read();
    const c = db.certifications.find(x => x.productId === productId);
    if (!c) return null;
    const map = {
      received: { status: 'initial_check', label: 'Contrôle initial' },
      initial_check: { status: 'field_verification', label: 'Vérification terrain' },
      field_verification: { status: 'certified', label: 'Certification accordée' },
    };
    const curr = map[c.status] || null;
    if (!curr) return c;
    c.status = curr.status;
    c.history.push({ at: todayISO(), label: curr.label });
    c.updatedAt = todayISO();
    const product = db.products.find(p=>p.id===productId);
    if (c.status === 'certified') product.status = 'certified';
    FakeAPI.write(db);
    return c;
  }

  // Messaging
  static listMessages(userId) { return FakeAPI.read().messages.filter(m => m.userId === userId); }
  static sendMessage(userId, text) {
    const db = FakeAPI.read();
    const m = { id: uid(), userId, from: 'producer', text, at: todayISO() };
    db.messages.push(m);
    // simulate admin echo
    db.messages.push({ id: uid(), userId, from: 'admin', text: 'Nous avons bien reçu votre message. RDV terrain possible mardi 10h.', at: todayISO() });
    FakeAPI.write(db);
    return m;
  }

  // Notifications
  static listNotifications(userId) { return FakeAPI.read().notifications.filter(n => n.userId === userId).sort((a,b)=> (a.date < b.date?1:-1)); }
  static markNotif(userId, id) { const db = FakeAPI.read(); const n = db.notifications.find(x=>x.id===id && x.userId===userId); if(n) n.read = true; FakeAPI.write(db); }

  // Sales
  static salesByUser(userId) { return FakeAPI.read().sales.filter(s => s.userId === userId); }
}

/********************* SMALL UI ATOMS *********************/
const Field = ({ label, children, hint, error }) => (
  <div style={{ display: 'grid', gap: 8 }}>
    {label && <label style={S.label}>{label}</label>}
    {children}
    {hint && <div style={S.muted}>{hint}</div>}
    {error && <div style={S.error}>{error}</div>}
  </div>
);

const TextInput = (props) => <input {...props} style={{ ...S.input, ...(props.style||{}) }} />;

const Button = ({ children, onClick, type='button', ghost=false, style }) => (
  <button type={type} onClick={onClick} style={{ ...(ghost? S.btnGhost: S.btn), ...(style||{}) }}>{children}</button>
);

const Divider = () => <div style={{ height: 1, background: '#1e2a4a', margin: '8px 0 16px' }} />;

/********************* AUTH SCREENS *********************/
function LoginScreen({ goto }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try { await FakeAPI.login(identifier.trim(), password); goto('app'); }
    catch (e) { setErr(e.message); }
  };

  return (
    <div style={S.page}>
      <style>{S.responsive}</style>
      <div style={S.rightPanel}>
        <form onSubmit={submit} style={S.authCard}>
          <div style={S.brand}>
            <span style={S.brandLogo} />
            <div>
              <h1 style={S.h1}>GALA – Espace Producteur</h1>
              <div style={S.muted}>Connexion à votre espace sécurisé</div>
            </div>
          </div>
          <Divider />
          <div style={{ display:'grid', gap:12 }}>
            <Field label="Email ou Téléphone">
              <TextInput placeholder="ex: prod@exemple.com ou 097..." value={identifier} onChange={(e)=>setIdentifier(e.target.value)} />
            </Field>
            <Field label="Mot de passe">
              <TextInput type="password" placeholder="••••••••" value={password} onChange={(e)=>setPassword(e.target.value)} />
            </Field>
            {err && <div style={S.error}>{err}</div>}
            <Button type="submit">Connexion</Button>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <span style={S.link} onClick={()=>goto('forgot')}>Mot de passe oublié ?</span>
              <span><span style={S.muted}>Nouveau ? </span><span style={S.link} onClick={()=>goto('register')}>Créer un compte</span></span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function RegisterScreen({ goto }) {
  const [form, setForm] = useState({ fullName:'', orgName:'', email:'', phone:'', password:'', confirm:'', address:'', category:'' });
  const [consent, setConsent] = useState(false);
  const [otpInfo, setOtpInfo] = useState(null);
  const [err, setErr] = useState('');

  const change = (k, v) => setForm(prev=>({ ...prev, [k]: v }));
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    if (!consent) return setErr('Veuillez accepter la politique de confidentialité.');
    if (form.password !== form.confirm) return setErr('Les mots de passe ne correspondent pas.');
    try {
      const { user, otp } = await FakeAPI.register({
        name: form.fullName,
        org: form.orgName,
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
        address: form.address,
        category: form.category,
      });
      setOtpInfo({ email: user.email, otp });
    } catch (e) { setErr(e.message); }
  };

  const verify = async (e) => {
    e.preventDefault(); setErr('');
    try { await FakeAPI.verifyOTP(otpInfo.email, otpInfo.typed); alert('Compte vérifié. Vous pouvez vous connecter.'); goto('login'); }
    catch (e) { setErr(e.message); }
  };

  if (otpInfo && !otpInfo.verified) {
    return (
      <div style={S.page}><div style={S.rightPanel}>
        <form onSubmit={verify} style={S.authCard}>
          <h1 style={S.h1}>Vérification OTP</h1>
          <div style={S.muted}>Saisissez le code envoyé (simulation).<br/>Code pour test : <b>{otpInfo.otp}</b></div>
          <Divider />
          <Field label="Email">
            <TextInput value={otpInfo.email} disabled />
          </Field>
          <Field label="Code OTP">
            <TextInput placeholder="123456" value={otpInfo.typed||''} onChange={(e)=>setOtpInfo({...otpInfo, typed:e.target.value})} />
          </Field>
          {err && <div style={S.error}>{err}</div>}
          <Button type="submit">Valider</Button>
          <div style={{ marginTop:8 }}><span style={S.link} onClick={()=>goto('login')}>Retour</span></div>
        </form>
      </div></div>
    );
  }

  return (
    <div style={S.page}><div style={S.rightPanel}>
      <form onSubmit={submit} style={S.authCard}>
        <h1 style={S.h1}>Inscription Producteur</h1>
        <div style={S.muted}>Créez votre compte et sécurisez votre accès via OTP</div>
        <Divider />
        <div style={{ display:'grid', gap:12 }}>
          <div style={S.row}>
            <Field label="Nom complet"><TextInput value={form.fullName} onChange={e=>change('fullName', e.target.value)} /></Field>
            <Field label="Nom de la ferme / atelier"><TextInput value={form.orgName} onChange={e=>change('orgName', e.target.value)} /></Field>
          </div>
          <div style={S.row}>
            <Field label="Email"><TextInput value={form.email} onChange={e=>change('email', e.target.value)} /></Field>
            <Field label="Téléphone"><TextInput value={form.phone} onChange={e=>change('phone', e.target.value)} /></Field>
          </div>
          <div style={S.row}>
            <Field label="Mot de passe"><TextInput type="password" value={form.password} onChange={e=>change('password', e.target.value)} /></Field>
            <Field label="Confirmation"><TextInput type="password" value={form.confirm} onChange={e=>change('confirm', e.target.value)} /></Field>
          </div>
          <Field label="Adresse (optionnelle)"><TextInput value={form.address} onChange={e=>change('address', e.target.value)} /></Field>
          <Field label="Catégorie d’activité (farines, jus, condiments…)"><TextInput value={form.category} onChange={e=>change('category', e.target.value)} /></Field>
          <label style={{ ...S.label, display:'flex', alignItems:'center', gap:8 }}>
            <input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} />
            J’accepte la politique de confidentialité & conditions d’utilisation.
          </label>
          {err && <div style={S.error}>{err}</div>}
          <Button type="submit">Créer un compte</Button>
          <div><span style={S.link} onClick={()=>goto('login')}>Déjà inscrit ? Se connecter</span></div>
        </div>
      </form>
    </div></div>
  );
}

function ForgotPassword({ goto }) {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState(1);
  const [code, setCode] = useState('');
  const [pwd, setPwd] = useState('');
  const [err, setErr] = useState('');
  const [hint, setHint] = useState('');

  const request = async (e)=>{
    e.preventDefault(); setErr('');
    try { const { resetCode } = await FakeAPI.requestPasswordReset(email.trim()); setHint(`Code (simulation): ${resetCode}`); setStep(2); }
    catch (e) { setErr(e.message); }
  };
  const reset = async (e)=>{
    e.preventDefault(); setErr('');
    try { await FakeAPI.resetPassword(email.trim(), code.trim(), pwd); alert('Mot de passe réinitialisé'); goto('login'); }
    catch (e) { setErr(e.message); }
  };

  return (
    <div style={S.page}><div style={S.rightPanel}>
      <form onSubmit={step===1?request:reset} style={S.authCard}>
        <h1 style={S.h1}>Récupération de mot de passe</h1>
        <Divider />
        {step===1 ? (
          <>
            <Field label="Email"><TextInput value={email} onChange={e=>setEmail(e.target.value)} /></Field>
            {hint && <div style={S.success}>{hint}</div>}
            {err && <div style={S.error}>{err}</div>}
            <Button type="submit">Recevoir un code</Button>
          </>
        ) : (
          <>
            <Field label="Code reçu"><TextInput value={code} onChange={e=>setCode(e.target.value)} /></Field>
            <Field label="Nouveau mot de passe"><TextInput type="password" value={pwd} onChange={e=>setPwd(e.target.value)} /></Field>
            {err && <div style={S.error}>{err}</div>}
            <Button type="submit">Réinitialiser</Button>
          </>
        )}
        <div style={{ marginTop:8 }}><span style={S.link} onClick={()=>goto('login')}>Retour</span></div>
      </form>
    </div></div>
  );
}

/********************* DASHBOARD *********************/
function Sidebar({ route, setRoute, onLogout, notifCount=0 }) {
  const items = [
    { key:'home', label:'Accueil' },
    { key:'products', label:'Produits' },
    { key:'certification', label:'Certification' },
    { key:'sales', label:'Ventes' },
    { key:'support', label:'Support' },
  ];
  return (
    <aside className="__sidebar" style={S.sidebar}>
      <div style={S.brand}>
        <span style={S.brandLogo} />
        <div>
          <div style={{ fontWeight:700 }}>GALA Producteur</div>
          <div style={S.muted}>Tableau de bord</div>
        </div>
      </div>
      <nav style={S.nav}>
        {items.map(it=> (
          <div key={it.key} style={S.navItem(route===it.key)} onClick={()=>setRoute(it.key)}>
            <span>{it.label}</span>
            {it.key==='home' && notifCount>0 && <span style={S.tag}>{notifCount}</span>}
          </div>
        ))}
      </nav>
      <div style={{ marginTop: 'auto' }}>
        <Divider />
        <button onClick={onLogout} style={{ ...S.btnGhost, width: '100%' }}>Se déconnecter</button>
      </div>
    </aside>
  );
}

function Home({ user }) {
  const products = FakeAPI.listProducts(user.id);
  const notifs = FakeAPI.listNotifications(user.id);
  const sales = FakeAPI.salesByUser(user.id);
  const certified = products.filter(p=>p.status==='certified').length;
  const pending = products.filter(p=>p.status==='pending').length;

  return (
    <div style={S.section}>
      <div className="__grid3" style={S.grid3}>
        <div style={S.card}><div style={{ fontSize:12, color:'#9fb0ff' }}>Produits en vente</div><div style={{ fontSize:28, fontWeight:700 }}>{products.length}</div></div>
        <div style={S.card}><div style={{ fontSize:12, color:'#9fb0ff' }}>En certification</div><div style={{ fontSize:28, fontWeight:700 }}>{pending}</div></div>
        <div style={S.card}><div style={{ fontSize:12, color:'#9fb0ff' }}>Certifiés</div><div style={{ fontSize:28, fontWeight:700 }}>{certified}</div></div>
      </div>
      <div style={S.grid2} className="__grid2">
        <div style={S.card}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
            <div style={{ fontWeight:700 }}>Notifications</div>
            <span style={S.pill}>Total {notifs.length}</span>
          </div>
          <div style={{ display:'grid', gap:8 }}>
            {notifs.slice(0,5).map(n => (
              <div key={n.id} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 10px', border:'1px dashed #2a3a66', borderRadius:12 }}>
                <div>
                  <div style={{ fontSize:14 }}>{n.text}</div>
                  <div style={S.muted}>{new Date(n.date).toLocaleString()}</div>
                </div>
                {!n.read && <span style={S.tag}>Nouveau</span>}
              </div>
            ))}
            {notifs.length===0 && <div style={S.muted}>Aucune notification</div>}
          </div>
        </div>
        <div style={S.card}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
            <div style={{ fontWeight:700 }}>Ventes (30j)</div>
            <span style={S.pill}>Entrées {sales.length}</span>
          </div>
          <MiniBarChart data={aggregateSales(sales)} />
        </div>
      </div>
    </div>
  );
}

function aggregateSales(sales) {
  // aggregate by product name
  const map = {};
  sales.forEach(s => { map[s.productName] = (map[s.productName]||0) + s.amount; });
  return Object.entries(map).map(([name, total]) => ({ name, total }));
}

function MiniBarChart({ data }) {
  const max = Math.max(1, ...data.map(d=>d.total));
  return (
    <div style={{ display:'grid', gap:8 }}>
      {data.length===0 && <div style={S.muted}>Pas encore de ventes</div>}
      {data.map((d, i)=> (
        <div key={i} style={{ display:'grid', gridTemplateColumns:'120px 1fr 60px', alignItems:'center', gap:8 }}>
          <div style={{ fontSize:12, color:'#9fb0ff', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{d.name}</div>
          <div style={{ height:10, background:'#1e2a4a', borderRadius:999 }}>
            <div style={{ height:10, width: `${(d.total/max)*100}%`, background:'linear-gradient(90deg,#5b8cff,#7b61ff)', borderRadius:999 }} />
          </div>
          <div style={{ textAlign:'right', fontSize:12 }}>{d.total.toFixed(0)}</div>
        </div>
      ))}
    </div>
  );
}

function Products({ user, setRoute, onEdit }) {
  const [list, setList] = useState(FakeAPI.listProducts(user.id));
  useEffect(()=>{ setList(FakeAPI.listProducts(user.id)); }, [user.id]);

  const remove = (id)=>{ if (confirm('Supprimer ce produit ?')) { FakeAPI.deleteProduct(user.id, id); setList(FakeAPI.listProducts(user.id)); } };

  return (
    <div style={S.section}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <h3 style={{ margin:0 }}>Mes produits</h3>
        <Button onClick={()=>onEdit({})}>Ajouter un produit</Button>
      </div>
      <div style={S.card}>
        <table style={S.table}>
          <thead>
            <tr>
              <th style={S.th}>Produit</th>
              <th style={S.th}>Type</th>
              <th style={S.th}>Statut</th>
              <th style={S.th}>MAJ</th>
              <th style={S.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id}>
                <td style={S.td}><div style={{ fontWeight:600 }}>{p.name}</div><div style={S.muted}>{p.description}</div></td>
                <td style={S.td}>{p.transform || '—'}</td>
                <td style={S.td}><span style={S.badge(p.status==='certified' ? 'certified' : p.status==='rejected'?'rejected':'pending')}>{p.status==='certified'?'Certifié':p.status==='rejected'?'Rejeté':'En attente'}</span></td>
                <td style={S.td}>{new Date(p.updatedAt || p.createdAt).toLocaleString()}</td>
                <td style={S.td}>
                  <div style={S.rowActions}>
                    <Button ghost onClick={()=>onEdit(p)}>Modifier</Button>
                    <Button ghost onClick={()=>setRoute('certification')}>Certifier</Button>
                    <Button ghost onClick={()=>remove(p.id)}>Supprimer</Button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length===0 && (
              <tr><td style={S.td} colSpan={5}><div style={S.muted}>Aucun produit. Ajoutez votre premier produit.</div></td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductEditor({ user, editing, onClose }) {
  const [form, setForm] = useState({ id: editing.id, name: editing.name||'', description: editing.description||'', ingredients: editing.ingredients||'', transform: editing.transform||'', place: editing.place||'' });
  const change = (k,v)=> setForm(prev=>({ ...prev, [k]: v }));
  const save = ()=>{ if (!form.name) return alert('Nom requis'); FakeAPI.upsertProduct(user.id, { ...editing, ...form, updatedAt: todayISO() }); alert('Enregistré'); onClose(); };

  return (
    <div style={S.card}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
        <div style={{ fontWeight:700 }}>{editing.id? 'Modifier produit' : 'Nouveau produit'}</div>
        <Button ghost onClick={onClose}>Fermer</Button>
      </div>
      <div className="__grid2" style={S.grid2}>
        <Field label="Nom du produit"><TextInput value={form.name} onChange={e=>change('name', e.target.value)} /></Field>
        <Field label="Type de transformation (artisanale, semi-industrielle)"><TextInput value={form.transform} onChange={e=>change('transform', e.target.value)} /></Field>
        <Field label="Description"><TextInput value={form.description} onChange={e=>change('description', e.target.value)} /></Field>
        <Field label="Ingrédients"><TextInput value={form.ingredients} onChange={e=>change('ingredients', e.target.value)} /></Field>
        <Field label="Lieu de production"><TextInput value={form.place} onChange={e=>change('place', e.target.value)} /></Field>
      </div>
      <div style={{ display:'flex', gap:8, marginTop:12 }}>
        <Button onClick={save}>Enregistrer</Button>
        <Button ghost onClick={onClose}>Annuler</Button>
      </div>
    </div>
  );
}

function Certification({ user }) {
  const products = FakeAPI.listProducts(user.id);
  const [selected, setSelected] = useState(products[0]?.id || '');
  const [form, setForm] = useState({ name:'', description:'', ingredients:'', media:'', transform:'', place:'', docs:'' });
  const [timeline, setTimeline] = useState(selected? FakeAPI.timeline(selected): []);

  useEffect(()=>{ setTimeline(selected? FakeAPI.timeline(selected) : []); }, [selected]);

  const submit = ()=>{
    if (!selected) return alert('Sélectionnez un produit');
    FakeAPI.submitCertification(user.id, selected, form);
    setTimeline(FakeAPI.timeline(selected));
    alert('Certification soumise');
  };
  const adminNext = ()=>{ FakeAPI.adminProgress(selected); setTimeline(FakeAPI.timeline(selected)); };

  return (
    <div style={S.section}>
      <div style={S.card}>
        <div className="__grid3" style={S.grid3}>
          <Field label="Produit">
            <select value={selected} onChange={e=>setSelected(e.target.value)} style={{ ...S.input, appearance:'none' }}>
              <option value="">— Choisir —</option>
              {products.map(p=> <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </Field>
          <Field label="Nom"><TextInput value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /></Field>
          <Field label="Description"><TextInput value={form.description} onChange={e=>setForm({...form, description:e.target.value})} /></Field>
          <Field label="Ingrédients"><TextInput value={form.ingredients} onChange={e=>setForm({...form, ingredients:e.target.value})} /></Field>
          <Field label="Photos / vidéos (URL de test)"><TextInput value={form.media} onChange={e=>setForm({...form, media:e.target.value})} /></Field>
          <Field label="Type de transformation"><TextInput value={form.transform} onChange={e=>setForm({...form, transform:e.target.value})} /></Field>
          <Field label="Lieu de production"><TextInput value={form.place} onChange={e=>setForm({...form, place:e.target.value})} /></Field>
          <Field label="Documents (URL)"><TextInput value={form.docs} onChange={e=>setForm({...form, docs:e.target.value})} /></Field>
        </div>
        <div style={{ display:'flex', gap:8, marginTop:12 }}>
          <Button onClick={submit}>Soumettre à la certification</Button>
          <Button ghost onClick={adminNext} title="Simulation côté admin">Avancer une étape (simulateur)</Button>
        </div>
      </div>

      <div style={S.card}>
        <div style={{ fontWeight:700, marginBottom:8 }}>Timeline de certification</div>
        {timeline.length===0 ? (<div style={S.muted}>Aucune demande en cours.</div>) : (
          <div style={{ display:'grid', gap:12 }}>
            {timeline.map(t=> (
              <div key={t.id} style={{ display:'grid', gap:6, padding:'10px 12px', border:'1px dashed #2a3a66', borderRadius:12 }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <div><b>Statut :</b> {prettyCertStatus(t.status)}</div>
                  <div style={S.muted}>{new Date(t.updatedAt).toLocaleString()}</div>
                </div>
                <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                  {t.history.map((h,i)=> (
                    <span key={i} style={{ ...S.pill, borderStyle:'solid' }}>{h.label} · {new Date(h.at).toLocaleDateString()}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function prettyCertStatus(s){
  switch(s){
    case 'received': return 'Demande reçue';
    case 'initial_check': return 'Contrôle initial';
    case 'field_verification': return 'Vérification terrain';
    case 'certified': return 'Certification accordée';
    default: return s;
  }
}

function Support({ user }) {
  const [list, setList] = useState(FakeAPI.listMessages(user.id));
  const [msg, setMsg] = useState('');
  const send = ()=>{ if(!msg.trim()) return; FakeAPI.sendMessage(user.id, msg.trim()); setMsg(''); setList(FakeAPI.listMessages(user.id)); };
  return (
    <div style={S.card}>
      <div style={{ display:'grid', gap:12 }}>
        <div style={{ fontWeight:700 }}>Messagerie / Support</div>
        <div style={{ display:'grid', gap:8 }}>
          {list.map(m => (
            <div key={m.id} style={{ alignSelf: m.from==='producer'? 'end':'start', maxWidth: 520, padding:'8px 12px', borderRadius:12, border:'1px solid #1e2a4a', background: m.from==='producer'? 'rgba(91,140,255,0.12)':'#0f152a' }}>
              <div style={{ fontSize:12, color:'#9fb0ff' }}>{m.from==='producer'?'Vous':'GALA'}</div>
              <div>{m.text}</div>
              <div style={S.muted}>{new Date(m.at).toLocaleString()}</div>
            </div>
          ))}
          {list.length===0 && <div style={S.muted}>Aucun message</div>}
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:8 }}>
          <TextInput placeholder="Écrire un message…" value={msg} onChange={e=>setMsg(e.target.value)} />
          <Button onClick={send}>Envoyer</Button>
        </div>
      </div>
    </div>
  );
}

function Sales({ user }) {
  const sales = FakeAPI.salesByUser(user.id);
  return (
    <div style={S.section}>
      <div style={S.card}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <div style={{ fontWeight:700 }}>Statistiques de vente</div>
          <span style={S.pill}>Revenus estimés: {sales.reduce((a,b)=>a+b.amount,0).toFixed(2)} $</span>
        </div>
        <MiniBarChart data={aggregateSales(sales)} />
      </div>
    </div>
  );
}

function AppShell({ session, onLogout }) {
  const [route, setRoute] = useState('home');
  const [editing, setEditing] = useState(null);
  const user = session.user;
  const notifCount = FakeAPI.listNotifications(user.id).filter(n=>!n.read).length;

  return (
    <div className="__app" style={S.app}>
      <style>{S.responsive}</style>
      <Sidebar route={route} setRoute={setRoute} onLogout={onLogout} notifCount={notifCount} />
      <main style={S.main}>
        {route==='home' && <Home user={user} />}
        {route==='products' && (<>
          {!editing && <Products user={user} setRoute={setRoute} onEdit={(p)=>setEditing(p)} />}
          {editing && <ProductEditor user={user} editing={editing} onClose={()=>{ setEditing(null); }} />}
        </>)}
        {route==='certification' && <Certification user={user} />}
        {route==='support' && <Support user={user} />}
        {route==='sales' && <Sales user={user} />}
      </main>
    </div>
  );
}

/********************* ROOT APP *********************/
export default function Auth({navigate}) {
  const [boot, setBoot] = useState(false);
  const [screen, setScreen] = useState('login'); // login | register | forgot | app
  const session = useMemo(()=> FakeAPI.session(), [boot, screen]);

  useEffect(()=>{
    (async ()=>{ await FakeAPI.bootstrap(); setBoot(true); })();
  }, []);

  useEffect(()=>{
    if (session) setScreen('app');
  }, [session]);

  if (!boot) return <div style={{ padding: 40, color:'#e7ecff', fontFamily:'ui-sans-serif, system-ui' }}>Chargement…</div>;
  if (screen==='login') return <LoginScreen goto={setScreen} />;
  if (screen==='register') return <RegisterScreen goto={setScreen} />;
  if (screen==='forgot') return <ForgotPassword goto={setScreen} />;

  return <AppShell session={session} onLogout={()=>{ FakeAPI.logout(); setScreen('login'); }} />;
}

