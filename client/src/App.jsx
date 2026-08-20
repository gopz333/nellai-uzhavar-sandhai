import React, { useEffect, useMemo, useState } from 'react';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import {
  Sun, Moon, Languages, Leaf, Search, Printer, ShieldCheck,
  LogOut, Pencil, Save, Plus, RefreshCw, ShoppingCart, X, Trash2
} from 'lucide-react';

const DEFAULT_DATE = '18.08.2026';
const STORAGE_KEY = 'nellai_sandhai_rates_v1';
const ADMIN_KEY = 'nellai_sandhai_admin';

const translations = {
  en: {
    title:'Tirunelveli Uzhavar Sandhai', subtitle:'Daily Market Rates',
    vegetables:'Vegetables', fruits:'Fruits', home:'Home', admin:'Admin',
    search:'Search products...', today:'Today’s Market Rates',
    updated:'Last updated', select:'Select', selected:'Selected',
    print:'Print Selected', total:'Total', quantity:'Quantity',
    login:'Admin Login', username:'Username', password:'Password',
    logout:'Logout', dashboard:'Admin Dashboard', edit:'Edit', save:'Save',
    cancel:'Cancel', rate:'Rate', variety:'Variety', actions:'Actions',
    add:'Add Product', reset:'Reset to Original Rates', refresh:'Refresh',
    noRates:'No rates available.', kg:'kg', printTitle:'Selected Market Rates',
    note:'Rates are subject to daily market changes.',
    changePassword:'Change Admin Password', newPassword:'New Password',
    updatePassword:'Update Password', date:'Rate Date', export:'Export Backup',
    import:'Import Backup', delete:'Delete', confirmDelete:'Delete this rate?'
  },
  ta: {
    title:'திருநெல்வேலி உழவர் சந்தை', subtitle:'தினசரி விலைப்பட்டியல்',
    vegetables:'காய்கறிகள்', fruits:'பழங்கள்', home:'முகப்பு', admin:'நிர்வாகம்',
    search:'பொருட்களைத் தேடுங்கள்...', today:'இன்றைய சந்தை விலைகள்',
    updated:'கடைசியாக புதுப்பிக்கப்பட்டது', select:'தேர்வு', selected:'தேர்வு செய்யப்பட்டவை',
    print:'தேர்வு செய்தவற்றை அச்சிடு', total:'மொத்தம்', quantity:'அளவு',
    login:'நிர்வாக உள்நுழைவு', username:'பயனர் பெயர்', password:'கடவுச்சொல்',
    logout:'வெளியேறு', dashboard:'நிர்வாக டாஷ்போர்டு', edit:'திருத்து', save:'சேமி',
    cancel:'ரத்து', rate:'விலை', variety:'வகை', actions:'செயல்கள்',
    add:'பொருள் சேர்', reset:'அசல் விலைகளை மீட்டமை', refresh:'புதுப்பி',
    noRates:'விலைகள் இல்லை.', kg:'கிலோ', printTitle:'தேர்வு செய்யப்பட்ட சந்தை விலைகள்',
    note:'சந்தை நிலவரத்தின்படி விலைகள் தினமும் மாறலாம்.',
    changePassword:'நிர்வாக கடவுச்சொல்லை மாற்று', newPassword:'புதிய கடவுச்சொல்',
    updatePassword:'கடவுச்சொல்லை மாற்று', date:'விலை தேதி', export:'காப்புப்பிரதி',
    import:'காப்புப்பிரதியை இறக்கு', delete:'நீக்கு', confirmDelete:'இந்த விலையை நீக்கவா?'
  }
};

const IMG = {
  "Tomato":"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=80",
  "Brinjal":"https://images.unsplash.com/photo-1656846427877-3c2b0f3d5a56?auto=format&fit=crop&w=700&q=80",
  "Lady's Finger":"https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=700&q=80",
  "Apple":"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80",
  "Banana":"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80",
  "Orange / Malta":"https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=80",
  "Pineapple":"https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=80",
  "Watermelon":"https://images.unsplash.com/photo-1589985270958-72f0c6c9b4a8?auto=format&fit=crop&w=700&q=80"
};

const rows = [
["தக்காளி","Tomato","vegetable","ஒட்டு","Ottu","23"],["தக்காளி","Tomato","vegetable","நாடு","Nadu","18"],
["கத்தரிக்காய்","Brinjal","vegetable","வெள்ளை","White","36,34"],["கத்தரிக்காய்","Brinjal","vegetable","கீரி","Keeri","35,30"],["கத்தரிக்காய்","Brinjal","vegetable","வரி","Vari","35,30"],
["வெண்டைக்காய்","Lady's Finger","vegetable","","","30,28"],["புடலை","Snake Gourd","vegetable","","","20"],["சுரை","Bottle Gourd","vegetable","நாடு","Nadu","30"],["சுரை","Bottle Gourd","vegetable","சாதாரண","Regular","10"],["பீர்க்கு","Ridge Gourd","vegetable","","","40,35"],["பூசணி","Pumpkin","vegetable","","","18"],["தடியங்காய்","Ash Gourd","vegetable","","","16"],
["அவரை","Broad Beans","vegetable","பெல்ட்","Belt","65,60"],["அவரை","Broad Beans","vegetable","நாடு","Nadu","45,40"],["கொத்தவரை","Cluster Beans","vegetable","","","30"],
["பாகல்","Bitter Gourd","vegetable","சிறியது","Small","60,55"],["பாகல்","Bitter Gourd","vegetable","ஸ்டார்பாகல்","Star Bitter Gourd","65,60"],["பாகல்","Bitter Gourd","vegetable","பெரியது","Large","55,50"],["பாகல்","Bitter Gourd","vegetable","மிதிபாகல்","Mithipagal","100"],
["பச்சைமிளகாய்","Green Chilli","vegetable","சம்பா","Samba","42"],["பச்சைமிளகாய்","Green Chilli","vegetable","குண்டு","Gundu","46"],["முருங்கைக்காய்","Drumstick","vegetable","","","25"],
["பெரிய வெங்காயம்","Big Onion","vegetable","பெரியது","Large","46,44"],["பெரிய வெங்காயம்","Big Onion","vegetable","சிறியது","Small","42,40"],
["சின்ன வெங்காயம்","Small Onion","vegetable","நாடு","Nadu","75,70,65,60"],["சின்ன வெங்காயம்","Small Onion","vegetable","ஜண்டா","Janda","75,70"],
["காராமணி","Cowpea","vegetable","","","16"],["கோவக்காய்","Ivy Gourd","vegetable","","","60,55"],
["தேங்காய்","Coconut","vegetable","பெரியது","Large","63"],["தேங்காய்","Coconut","vegetable","நடுத்தரம்","Medium","62"],["தேங்காய்","Coconut","vegetable","சிறியது","Small","60"],
["வாழைக்காய்","Raw Banana","vegetable","","","30,25"],["வாழைப்பூ","Banana Flower","vegetable","1","1","15,12"],["வாழைத்தண்டு","Banana Stem","vegetable","1","1","10"],["வாழைஇலை","Banana Leaf","vegetable","5","5","20,15"],
["கீரை","Greens","vegetable","கட்டு","Bundle","15"],["மல்லிஇலை","Coriander Leaves","vegetable","","","45"],["புதினா","Mint Leaves","vegetable","","","55"],["கறிவேப்பிலை","Curry Leaves","vegetable","","","30"],
["வெள்ளரி","Cucumber","vegetable","சாம்பார்","Sambar","10"],["வெள்ளரி","Cucumber","vegetable","நாடு","Nadu","10"],["வெள்ளரி","Cucumber","vegetable","சாலட்","Salad","35,30"],["வெள்ளரி","Cucumber","vegetable","நைஸ்","Nice","65,60"],
["இஞ்சி","Ginger","vegetable","பழையது","Old","175,170"],["இஞ்சி","Ginger","vegetable","புதியது","New","85,80"],["இஞ்சி","Ginger","vegetable","மோடு","Moadu","70,60"],
["மாங்காய்","Raw Mango","vegetable","கல்லாமை","Kallamai","85,80"],["மாங்காய்","Raw Mango","vegetable","நாடு","Nadu","65,60"],
["நார்த்தங்காய்","Citron","vegetable","","","35,30"],["முள்ளங்கி","Radish","vegetable","","","35,30"],["உருளைக்கிழங்கு","Potato","vegetable","","","28,26"],
["கேரட்","Carrot","vegetable","ஊட்டி","Ooty","80"],["கேரட்","Carrot","vegetable","பொடிகேரட்","Small Carrot","44"],["ரிங்பீன்ஸ்","Ring Beans","vegetable","","","90,85"],
["சௌசௌ","Chow Chow","vegetable","","","36"],["முட்டைக்கோஸ்","Cabbage","vegetable","","","30,28"],
["பீட்ரூட்","Beetroot","vegetable","கம்பம்","Kambam","48"],["பீட்ரூட்","Beetroot","vegetable","உடுமலை","Udumalai","48"],["பீட்ரூட்","Beetroot","vegetable","ஊட்டி","Ooty","66"],
["காலிபிளவர்","Cauliflower","vegetable","","","46,44"],["குடமிளகாய்","Capsicum","vegetable","","","55"],["பஜ்ஜிமிளகாய்","Bajji Chilli","vegetable","","","75,70"],
["வெள்ளைபூண்டு","Garlic","vegetable","நாடு","Nadu","280,270,250"],["வெள்ளைபூண்டு","Garlic","vegetable","மலைபூண்டு","Hill Garlic","330,310"],
["பட்டர்பீன்ஸ்","Butter Beans","vegetable","வரி","Vari","120"],["பட்டர்பீன்ஸ்","Butter Beans","vegetable","பட்டர்பெரியது","Large Butter","160,150"],
["சோயாபீன்ஸ்","Soy Beans","vegetable","","","130,120"],["பச்சைபட்டாணி","Green Peas","vegetable","","","180,160"],
["சேம்பு","Colocasia","vegetable","பெரியது","Large","55"],["சேம்பு","Colocasia","vegetable","நாடு","Nadu","45"],["சேனைக்கிழங்கு","Elephant Yam","vegetable","","","45,40"],["சீனிக்கிழங்கு","Sweet Potato","vegetable","","","35,30"],["பனங்கிழங்கு","Palmyra Tuber","vegetable","","","60,50"],
["வாழைப்பழம்","Banana","fruit","செவ்வாழை","Red Banana","100"],["வாழைப்பழம்","Banana","fruit","ஏலக்கி","Elakki","90"],["வாழைப்பழம்","Banana","fruit","மட்டி","Mattai","80,70"],["வாழைப்பழம்","Banana","fruit","நேந்திரன்","Nendran","80"],["வாழைப்பழம்","Banana","fruit","கற்பூரவள்ளி","Karpuravalli","60"],["வாழைப்பழம்","Banana","fruit","கோழிகூடு","Kozhikkoodu","60"],["வாழைப்பழம்","Banana","fruit","நாடு","Nadu","60"],
["எலுமிச்சைபழம்","Lemon","fruit","","","120,110"],["ஆப்பிள்","Apple","fruit","","","240,220,200"],["அன்னாசி","Pineapple","fruit","","","70,60"],["மாதுளை","Pomegranate","fruit","","","180,160"],
["கொய்யா","Guava","fruit","சிவப்பு","Red","80"],["கொய்யா","Guava","fruit","வெள்ளை","White","60"],["சப்போட்டா","Sapota","fruit","","","50,40"],["பப்பாளி","Papaya","fruit","","","40,35"],["நெல்லிக்காய்","Amla","fruit","","","45,40"],
["திராட்சை","Grapes","fruit","பன்னீர்","Panneer","120,110"],["சாத்துக்குடி","Sweet Lime","fruit","","","80,70"],["கிர்ணிபழம்","Muskmelon","fruit","","","50"],["சீதாப்பழம்","Custard Apple","fruit","","","100,80"],
["கமலஆரஞ்சு/மால்டா","Orange / Malta","fruit","","","160"],["தர்பூசணி","Watermelon","fruit","","","30,25"],
["மாம்பழம்","Mango","fruit","செந்தூரம்","Sendhooram","80"],["மாம்பழம்","Mango","fruit","சப்பட்டை","Sapattai","100,80"],["மாம்பழம்","Mango","fruit","பஞ்சவர்ணம்","Panchavarnam","80"],["மாம்பழம்","Mango","fruit","இமாம்","Imam","150,140"],["மாம்பழம்","Mango","fruit","பங்கனபள்ளி","Banganapalli","80"],["மாம்பழம்","Mango","fruit","நீலம்","Neelam","60"]
];

function imageFor(en,cat){
  if(IMG[en]) return IMG[en];
  return `https://loremflickr.com/700/500/${encodeURIComponent(en)},${cat}`;
}

function makeInitialData(){
  const products = [];
  const productMap = new Map();
  rows.forEach((r,i)=>{
    const key = `${r[0]}|${r[2]}`;
    let p = productMap.get(key);
    if(!p){
      p={id:`p${products.length+1}`,name_tamil:r[0],name_english:r[1],category:r[2],image_url:imageFor(r[1],r[2]),unit:'kg',rates:[]};
      productMap.set(key,p); products.push(p);
    }
    p.rates.push({
      id:`r${i+1}`, variety_tamil:r[3], variety_english:r[4],
      rate_text:r[5], calculation_rate:Number(String(r[5]).split(',')[0])||0,
      updated_at:`2026-08-18T08:30:00`, updated_by:'Admin'
    });
  });
  return {date:DEFAULT_DATE, products};
}

function loadData(){
  try { const x=JSON.parse(localStorage.getItem(STORAGE_KEY)); if(x?.products) return x; } catch{}
  const x=makeInitialData(); localStorage.setItem(STORAGE_KEY,JSON.stringify(x)); return x;
}
function saveData(data){localStorage.setItem(STORAGE_KEY,JSON.stringify(data))}
function formatDate(value,lang='ta'){
  if(!value)return '—';
  return new Intl.DateTimeFormat(lang==='ta'?'ta-IN':'en-IN',{dateStyle:'medium',timeStyle:'short'}).format(new Date(value));
}
function now(){return new Date().toISOString()}

function useSettings(){
  const [lang,setLang]=useState(localStorage.getItem('lang')||'ta');
  const [dark,setDark]=useState(localStorage.getItem('theme')==='dark');
  useEffect(()=>localStorage.setItem('lang',lang),[lang]);
  useEffect(()=>{localStorage.setItem('theme',dark?'dark':'light');document.documentElement.classList.toggle('dark',dark)},[dark]);
  return {lang,setLang,dark,setDark,t:k=>translations[lang][k]||k};
}

function Header({settings}){
  const {lang,setLang,dark,setDark,t}=settings;
  return <header className="topbar">
    <Link className="brand" to="/"><span className="brand-icon"><Leaf size={24}/></span><span><strong>{t('title')}</strong><small>Palayamkottai • Maharaja Nagar</small></span></Link>
    <nav><NavLink to="/vegetables">{t('vegetables')}</NavLink><NavLink to="/fruits">{t('fruits')}</NavLink><NavLink to="/admin">{t('admin')}</NavLink></nav>
    <div className="header-actions"><button className="icon-btn" onClick={()=>setLang(lang==='ta'?'en':'ta')}><Languages size={19}/>{lang==='ta'?'EN':'தமிழ்'}</button><button className="icon-btn" onClick={()=>setDark(!dark)}>{dark?<Sun size={19}/>:<Moon size={19}/>}</button></div>
  </header>
}
function Layout({children,settings}){return <><Header settings={settings}/><main>{children}</main><footer>© Tirunelveli Uzhavar Sandhai • Maharaja Nagar, Palayamkottai</footer></>}

function Home({settings}){
  const {t}=settings;
  return <Layout settings={settings}><section className="hero"><div><div className="pill">🌾 {t('today')}</div><h1>{t('title')}</h1><p>{t('subtitle')} • திருநெல்வேலி மாவட்டம், பாளையங்கோட்டை, மகாராஜநகர்</p><div className="hero-buttons"><Link to="/vegetables" className="primary">{t('vegetables')} →</Link><Link to="/fruits" className="secondary">{t('fruits')} →</Link></div></div><div className="hero-art">🌽<span>🥬</span><b>🍎</b><i>🍅</i></div></section>
  <section className="feature-grid"><div className="feature"><span>🥕</span><h3>{t('vegetables')}</h3><p>Daily vegetable prices with varieties.</p></div><div className="feature"><span>🍎</span><h3>{t('fruits')}</h3><p>Daily fruit prices in one place.</p></div><div className="feature"><span>🧾</span><h3>{t('print')}</h3><p>Select items, quantity and print the total.</p></div><div className="feature"><span>🔐</span><h3>{t('admin')}</h3><p>Edit rates locally without a database.</p></div></section></Layout>
}

function RatePage({category,settings}){
  const {t,lang}=settings; const [data,setData]=useState(loadData); const [search,setSearch]=useState(''); const [selected,setSelected]=useState([]);
  const products=useMemo(()=>data.products.filter(p=>p.category===category && (!search||p.name_tamil.includes(search)||p.name_english.toLowerCase().includes(search.toLowerCase()))),[data,category,search]);
  function refresh(){setData(loadData())}
  function toggle(p,r){const key=`${p.id}-${r.id}`;setSelected(s=>s.some(x=>x.key===key)?s.filter(x=>x.key!==key):[...s,{key,p,r,qty:1}])}
  const total=selected.reduce((a,x)=>a+x.r.calculation_rate*x.qty,0);
  return <Layout settings={settings}><section className="page-head"><div><span className="eyebrow">{category==='vegetable'?'🥕':'🍎'}</span><h1>{category==='vegetable'?t('vegetables'):t('fruits')}</h1><p>{t('updated')}: {formatDate(data.products.flatMap(p=>p.rates).sort((a,b)=>new Date(b.updated_at)-new Date(a.updated_at))[0]?.updated_at,lang)}</p></div><button className="secondary" onClick={refresh}><RefreshCw size={18}/>{t('refresh')}</button></section>
  <div className="toolbar"><div className="search"><Search size={19}/><input placeholder={t('search')} value={search} onChange={e=>setSearch(e.target.value)}/></div></div>
  <div className="product-grid">{products.map(p=><ProductCard key={p.id} p={p} lang={lang} t={t} selected={selected} toggle={toggle}/>)}</div>
  {!products.length&&<div className="empty">{t('noRates')}</div>}
  {selected.length>0&&<PrintTray selected={selected} setSelected={setSelected} total={total} settings={settings}/>}</Layout>
}

function ProductCard({p,lang,t,selected,toggle}){
  return <article className="product-card"><img src={p.image_url} alt={p.name_english} onError={e=>{e.currentTarget.src=`https://loremflickr.com/700/500/${encodeURIComponent(p.name_english)}`}}/><div className="product-body"><h3>{lang==='ta'?p.name_tamil:p.name_english}</h3><small>{lang==='ta'?p.name_english:p.name_tamil}</small><div className="rates">{p.rates.map(r=>{const key=`${p.id}-${r.id}`,checked=selected.some(x=>x.key===key);return <label className={`rate-row ${checked?'chosen':''}`} key={r.id}><input type="checkbox" checked={checked} onChange={()=>toggle(p,r)}/><span>{lang==='ta'?(r.variety_tamil||'பொது'):(r.variety_english||'Regular')}</span><b>₹{r.rate_text}</b></label>})}</div><small className="updated">{t('updated')}: {formatDate(p.rates[0]?.updated_at,lang)}</small></div></article>
}

function PrintTray({selected,setSelected,total,settings}){
  const {t,lang}=settings;
  return <div className="print-tray"><div><ShoppingCart size={20}/><strong>{selected.length} {t('selected')}</strong><span>₹{total.toFixed(2)}</span></div><button className="primary" onClick={()=>window.print()}><Printer size={18}/>{t('print')}</button><button className="icon-btn" onClick={()=>setSelected([])}><X size={18}/></button><div className="selected-items">{selected.map(x=><div key={x.key}><span>{lang==='ta'?x.p.name_tamil:x.p.name_english} • {lang==='ta'?(x.r.variety_tamil||'பொது'):(x.r.variety_english||'Regular')}</span><input type="number" min=".1" step=".1" value={x.qty} onChange={e=>setSelected(s=>s.map(a=>a.key===x.key?{...a,qty:Math.max(.1,Number(e.target.value)||1)}:a))}/><span>₹{(x.r.calculation_rate*x.qty).toFixed(2)}</span></div>)}</div>
  <div className="print-only bill"><h1>{lang==='ta'?'திருநெல்வேலி உழவர் சந்தை':'Tirunelveli Uzhavar Sandhai'}</h1><p>{lang==='ta'?'பாளையங்கோட்டை, மகாராஜநகர்':'Maharaja Nagar, Palayamkottai'}</p><h2>{t('printTitle')}</h2><p>{new Date().toLocaleDateString(lang==='ta'?'ta-IN':'en-IN')}</p><table><thead><tr><th>{lang==='ta'?'பொருள்':'Item'}</th><th>{t('quantity')}</th><th>{t('rate')}</th><th>{t('total')}</th></tr></thead><tbody>{selected.map(x=><tr key={x.key}><td>{lang==='ta'?x.p.name_tamil:x.p.name_english} {lang==='ta'?(x.r.variety_tamil||''):(x.r.variety_english||'')}</td><td>{x.qty} kg</td><td>₹{x.r.calculation_rate}</td><td>₹{(x.r.calculation_rate*x.qty).toFixed(2)}</td></tr>)}</tbody><tfoot><tr><th colSpan="3">{t('total')}</th><th>₹{total.toFixed(2)}</th></tr></tfoot></table><p>{t('note')}</p></div></div>
}

function Admin({settings}){
  const [logged,setLogged]=useState(sessionStorage.getItem(ADMIN_KEY)==='1');
  const [user,setUser]=useState('admin'),[pass,setPass]=useState('');
  const {t}=settings;
  if(!logged)return <Layout settings={settings}><div className="login-card"><ShieldCheck size={42}/><h1>{t('login')}</h1><p>Local admin — no database required.</p><input placeholder={t('username')} value={user} onChange={e=>setUser(e.target.value)}/><input type="password" placeholder={t('password')} value={pass} onChange={e=>setPass(e.target.value)}/><button className="primary" onClick={()=>{const pw=localStorage.getItem('nellai_admin_password')||'admin123';if(user==='admin'&&pass===pw){sessionStorage.setItem(ADMIN_KEY,'1');setLogged(true)}else alert('Invalid username or password')}}>{t('login')}</button><small>Demo login: admin / admin123</small></div></Layout>
  return <AdminDashboard settings={settings} onLogout={()=>{sessionStorage.removeItem(ADMIN_KEY);setLogged(false)}}/>
}

function AdminDashboard({settings,onLogout}){
  const {t,lang}=settings; const [data,setData]=useState(loadData); const [category,setCategory]=useState('vegetable'); const [editing,setEditing]=useState(null); const [form,setForm]=useState({}); const [newP,setNewP]=useState({name_tamil:'',name_english:'',category:'vegetable',variety_tamil:'',variety_english:'',rate_text:'',calculation_rate:''});
  const products=data.products.filter(p=>p.category===category);
  function refresh(){setData(loadData())}
  function save(){const d=structuredClone(data);for(const p of d.products){for(const r of p.rates){if(r.id===editing){Object.assign(r,{...form,calculation_rate:Number(form.calculation_rate)||0,updated_at:now(),updated_by:'Admin'});}}}saveData(d);setEditing(null);setData(d)}
  function add(){if(!newP.name_tamil||!newP.name_english||!newP.rate_text)return alert('Fill product name and rate');const d=structuredClone(data);const p={id:'p'+Date.now(),name_tamil:newP.name_tamil,name_english:newP.name_english,category:newP.category,image_url:imageFor(newP.name_english,newP.category),unit:'kg',rates:[{id:'r'+Date.now(),variety_tamil:newP.variety_tamil,variety_english:newP.variety_english,rate_text:newP.rate_text,calculation_rate:Number(newP.calculation_rate)||Number(String(newP.rate_text).split(',')[0]),updated_at:now(),updated_by:'Admin'}]};d.products.push(p);saveData(d);setData(d);setNewP({...newP,name_tamil:'',name_english:'',variety_tamil:'',variety_english:'',rate_text:'',calculation_rate:''})}
  function del(p,r){if(!confirm(t('confirmDelete')))return;const d=structuredClone(data);const pp=d.products.find(x=>x.id===p.id);pp.rates=pp.rates.filter(x=>x.id!==r.id);if(!pp.rates.length)d.products=d.products.filter(x=>x.id!==p.id);saveData(d);setData(d)}
  function reset(){if(confirm('Reset all rates to the original 18-08-2026 data?')){const d=makeInitialData();saveData(d);setData(d)}}
  function changePw(){const p=prompt(t('newPassword'));if(p){localStorage.setItem('nellai_admin_password',p);alert('Password updated')}}
  function exportBackup(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='nellai-sandhai-backup.json';a.click();URL.revokeObjectURL(a.href)}
  function importBackup(e){const file=e.target.files?.[0];if(!file)return;const rd=new FileReader();rd.onload=()=>{try{const d=JSON.parse(rd.result);if(!d.products)throw 0;saveData(d);setData(d);alert('Backup imported')}catch{alert('Invalid backup file')}};rd.readAsText(file)}
  return <Layout settings={settings}><section className="admin-head"><div><span className="eyebrow">🔐 ADMIN</span><h1>{t('dashboard')}</h1><p>Changes are saved in this browser only.</p></div><button className="secondary" onClick={onLogout}><LogOut size={18}/>{t('logout')}</button></section>
  <div className="admin-tabs"><button className={category==='vegetable'?'active':''} onClick={()=>setCategory('vegetable')}>{t('vegetables')}</button><button className={category==='fruit'?'active':''} onClick={()=>setCategory('fruit')}>{t('fruits')}</button></div>
  <div className="admin-actions"><button className="secondary" onClick={refresh}><RefreshCw size={17}/>{t('refresh')}</button><button className="secondary" onClick={reset}>↩ {t('reset')}</button><button className="secondary" onClick={changePw}>🔑 {t('changePassword')}</button><button className="secondary" onClick={exportBackup}>⬇ {t('export')}</button><label className="secondary">⬆ {t('import')}<input type="file" accept=".json" hidden onChange={importBackup}/></label></div>
  <section className="add-box"><h2><Plus size={19}/>{t('add')}</h2><div className="form-grid"><input placeholder="பெயர் (Tamil)" value={newP.name_tamil} onChange={e=>setNewP({...newP,name_tamil:e.target.value})}/><input placeholder="Name (English)" value={newP.name_english} onChange={e=>setNewP({...newP,name_english:e.target.value})}/><input placeholder="Variety Tamil" value={newP.variety_tamil} onChange={e=>setNewP({...newP,variety_tamil:e.target.value})}/><input placeholder="Variety English" value={newP.variety_english} onChange={e=>setNewP({...newP,variety_english:e.target.value})}/><input placeholder="Rate e.g. 65,60" value={newP.rate_text} onChange={e=>setNewP({...newP,rate_text:e.target.value})}/><input type="number" placeholder="Bill rate" value={newP.calculation_rate} onChange={e=>setNewP({...newP,calculation_rate:e.target.value})}/><select value={newP.category} onChange={e=>setNewP({...newP,category:e.target.value})}><option value="vegetable">{t('vegetables')}</option><option value="fruit">{t('fruits')}</option></select><button className="primary" onClick={add}><Plus size={17}/>{t('add')}</button></div></section>
  <div className="admin-list">{products.map(p=><div className="admin-product" key={p.id}><div className="admin-product-title"><img src={p.image_url} onError={e=>e.currentTarget.style.display='none'}/><div><h3>{lang==='ta'?p.name_tamil:p.name_english}</h3><small>{lang==='ta'?p.name_english:p.name_tamil}</small></div></div>{p.rates.map(r=>editing===r.id?<div className="edit-row" key={r.id}><input value={form.variety_tamil||''} placeholder="Tamil variety" onChange={e=>setForm({...form,variety_tamil:e.target.value})}/><input value={form.variety_english||''} placeholder="English variety" onChange={e=>setForm({...form,variety_english:e.target.value})}/><input value={form.rate_text||''} placeholder="Rate text" onChange={e=>setForm({...form,rate_text:e.target.value})}/><input type="number" value={form.calculation_rate??''} placeholder="Bill rate" onChange={e=>setForm({...form,calculation_rate:e.target.value})}/><button className="primary" onClick={save}><Save size={16}/>{t('save')}</button><button className="icon-btn" onClick={()=>setEditing(null)}><X size={16}/></button></div>:<div className="rate-admin-row" key={r.id}><span>{lang==='ta'?(r.variety_tamil||'பொது'):(r.variety_english||'Regular')}</span><b>₹{r.rate_text}</b><small>{t('updated')}: {formatDate(r.updated_at,lang)}</small><button className="secondary small" onClick={()=>{setEditing(r.id);setForm({...r})}}><Pencil size={15}/>{t('edit')}</button><button className="icon-btn small" onClick={()=>del(p,r)}><Trash2 size={15}/></button></div>)}</div>)}</div></Layout>
}

export default function App(){
  const settings=useSettings();
  return <Routes><Route path="/" element={<Home settings={settings}/>}/><Route path="/vegetables" element={<RatePage category="vegetable" settings={settings}/>}/><Route path="/fruits" element={<RatePage category="fruit" settings={settings}/>}/><Route path="/admin" element={<Admin settings={settings}/>}/></Routes>
}
