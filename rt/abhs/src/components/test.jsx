import { useState, useEffect, useRef, createContext, useContext } from "react";


// ─── THEME ────────────────────────────────────────────────────────────────────
const ThemeContext = createContext();
function useTheme() { return useContext(ThemeContext); }
function getTheme(dark) {
  return dark ? {
    bg:"#0f1117",bgSec:"#1a1d27",bgTer:"#242736",
    text:"#e8e8e8",textSec:"#9a9aaa",textTer:"#555570",
    border:"rgba(255,255,255,0.08)",borderSec:"rgba(255,255,255,0.14)",
    navBg:"#0f1117",inputBg:"#1a1d27",cardBg:"#1a1d27",
    modalBg:"#1a1d27",rowHover:"rgba(255,255,255,0.03)",
    accent:"#378ADD",accentBg:"#0C2A4A",
  } : {
    bg:"#ffffff",bgSec:"#f5f5f3",bgTer:"#e8e8e5",
    text:"#111111",textSec:"#666666",textTer:"#aaaaaa",
    border:"rgba(0,0,0,0.08)",borderSec:"rgba(0,0,0,0.15)",
    navBg:"#ffffff",inputBg:"#ffffff",cardBg:"#ffffff",
    modalBg:"#ffffff",rowHover:"rgba(0,0,0,0.02)",
    accent:"#185FA5",accentBg:"#E6F1FB",
  };
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const FB = "https://sygeo.ma/wp-content/uploads/2024/04/BARRAGE-sygeo_0003_BARRAGE-AL-WAHDA.jpg";
const IMGS = {
  "Al Wahda": FB,
  "Allal El Fassi": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Barrage_Allal_Fassi.jpg",
  "Idriss Ier": "https://fr.le360.ma/resizer/v2/RXYJDS6X7VCHRF6WW44VD5AWZQ.jpeg?auth=381b543755827307bef8c0831a9665cead4f9ce1c487631c38de99c5053328a5&smart=true&width=1216&height=684",
  "M'dez": "https://www.maroc.ma/sites/default/files/2025-03/Sebou.png",
  "Bouhouda": "https://f2.hespress.com/wp-content/uploads/2025/12/barrage-900x600.jpg",
  "Sahla": "https://fnh.ma/uploads/actualites/69c3b9d945a30_Barrages.jpg",
  "Bab Louta": "https://www.novec.ma/wp-content/uploads/2016/06/BAB-LOUTA.jpg",
};

const BARRAGES = [
  { nom:"Al Wahda",   prov:"Ouergha",    oued:"Ouergha", cree:"1997-01-15", cap:3800, niv:58.2,  pct:85,  mes:"2026-03-21", img:IMGS["Al Wahda"],     lat:34.480, lng:-5.080,
    hist:[{d:"2026-03-21",p:85},{d:"2026-02-15",p:80},{d:"2026-01-10",p:62},{d:"2025-12-01",p:44}] },
  { nom:"Allal El Fassi", prov:"Fès-Meknès", oued:"Sebou",  cree:"1990-06-01", cap:730,  niv:92.4,  pct:91,  mes:"2026-03-21", img:IMGS["Allal El Fassi"], lat:33.930, lng:-4.720,
    hist:[{d:"2026-03-21",p:91},{d:"2026-02-15",p:85},{d:"2026-01-10",p:70},{d:"2025-12-01",p:55}] },
  { nom:"Idriss Ier", prov:"Taounate",  oued:"Guigou", cree:"1973-04-22", cap:1180, niv:156.8, pct:91,  mes:"2026-03-21", img:IMGS["Idriss Ier"],    lat:34.180, lng:-4.530,
    hist:[{d:"2026-03-21",p:91},{d:"2026-02-15",p:82},{d:"2026-01-10",p:65},{d:"2025-12-01",p:40}] },
  { nom:"M'dez",      prov:"Sefrou",    oued:"Guigou", cree:"2023-03-10", cap:724,  niv:88.5,  pct:70,  mes:"2026-03-20", img:IMGS["M'dez"],         lat:33.650, lng:-4.820,
    hist:[{d:"2026-03-20",p:70},{d:"2026-02-10",p:58},{d:"2026-01-05",p:40}] },
  { nom:"Bouhouda",   prov:"Sidi Kacem",oued:"Ouergha",cree:"1979-09-01", cap:180,  niv:45.1,  pct:100, mes:"2026-03-21", img:IMGS["Bouhouda"],      lat:34.550, lng:-5.380,
    hist:[{d:"2026-03-21",p:100},{d:"2026-02-15",p:92},{d:"2026-01-10",p:78}] },
  { nom:"Sahla",      prov:"Taounate",  oued:"Sebou",  cree:"1993-12-15", cap:82,   niv:22.0,  pct:100, mes:"2026-03-21", img:IMGS["Sahla"],         lat:34.320, lng:-4.950,
    hist:[{d:"2026-03-21",p:100},{d:"2026-02-15",p:95},{d:"2026-01-10",p:82}] },
  { nom:"Bab Louta",  prov:"Taounate",  oued:"Lebène", cree:"1994-05-20", cap:53,   niv:14.3,  pct:100, mes:"2026-03-21", img:IMGS["Bab Louta"],     lat:34.420, lng:-4.680,
    hist:[{d:"2026-03-21",p:100},{d:"2026-02-15",p:98},{d:"2026-01-10",p:85}] },
];

const MOIS=["jan","fév","mar","avr","mai","jun","jul","aoû","sep","oct","nov","déc"];
function fmtDate(d){if(!d)return"—";const[y,m,dd]=d.split("-");return`${dd} ${MOIS[+m-1]} ${y}`;}
function gc(p){return p>=70?"#1D9E75":p>=30?"#BA7517":"#E24B4A";}
function gs(p,dark){
  if(p>=70)return{bg:dark?"#0d2e1a":"#EAF3DE",color:dark?"#5DCAA5":"#27500A",label:"Normal"};
  if(p>=30)return{bg:dark?"#2e1f00":"#FAEEDA",color:dark?"#EF9F27":"#633806",label:"Attention"};
  return{bg:dark?"#2e0d0d":"#FCEBEB",color:dark?"#F09595":"#791F1F",label:"Critique"};
}
function today(){return new Date().toISOString().split("T")[0];}

// ─── 
const IconEye=()=>(<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 8C3 4 5 2.5 8 2.5S13 4 15 8c-2 4-4 5.5-7 5.5S3 12 1 8z"/><circle cx="8" cy="8" r="2.5"/></svg>);
const IconEdit=()=>(<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2.5l2.5 2.5L5 13.5H2.5V11L11 2.5z"/></svg>);
const IconTrash=()=>(<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="2 5 4 5 14 5"/><path d="M6 5V3.5h4V5"/><path d="M5 5l.8 9h4.4l.8-9"/></svg>);
const IconSun=()=>(<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="8" cy="8" r="3"/><line x1="8" y1="1" x2="8" y2="3"/><line x1="8" y1="13" x2="8" y2="15"/><line x1="1" y1="8" x2="3" y2="8"/><line x1="13" y1="8" x2="15" y2="8"/><line x1="3.05" y1="3.05" x2="4.46" y2="4.46"/><line x1="11.54" y1="11.54" x2="12.95" y2="12.95"/><line x1="12.95" y1="3.05" x2="11.54" y2="4.46"/><line x1="4.46" y1="11.54" x2="3.05" y2="12.95"/></svg>);
const IconMoon=()=>(<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M13.5 10A6 6 0 0 1 6 2.5a6 6 0 1 0 7.5 7.5z"/></svg>);
const IconLock=()=>(<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="7" width="10" height="8" rx="2"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>);

// ─── 
function Toast({msg,type}){
  const{t}=useTheme();if(!msg)return null;
  const bc=type==="danger"?"#E24B4A":type==="info"?"#185FA5":"#1D9E75";
  return(<div style={{position:"fixed",bottom:"1.5rem",right:"1.5rem",background:t.cardBg,border:`0.5px solid ${t.border}`,borderLeft:`4px solid ${bc}`,borderRadius:8,padding:"10px 18px",fontSize:13,zIndex:999,color:t.text,maxWidth:280}}>{msg}</div>);
}
function useToast(){
  const[toast,setToast]=useState({msg:"",type:"success"});
  const show=(msg,type="success")=>{setToast({msg,type});setTimeout(()=>setToast({msg:"",type:"success"}),3000);};
  return[toast,show];
}

// ───
function Modal({show,onClose,children,maxWidth=460}){
  const{t}=useTheme();if(!show)return null;
  return(<div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:100,display:"flex",alignItems:"flex-start",justifyContent:"center",paddingTop:"2rem",overflowY:"auto"}}>
    <div onClick={e=>e.stopPropagation()} style={{background:t.modalBg,borderRadius:12,border:`0.5px solid ${t.border}`,padding:"1.5rem",width:"100%",maxWidth,margin:"0 1rem 2rem",color:t.text}}>{children}</div>
  </div>);
}

// ─── CONFIRM DELETE ───────────────────────────────────────────────────────────
function ConfirmDelete({name,onCancel,onConfirm}){
  const{t,dark}=useTheme();
  return(<div style={{textAlign:"center"}}>
    <div style={{width:44,height:44,borderRadius:"50%",background:dark?"#2e0d0d":"#FCEBEB",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",color:"#E24B4A"}}><IconTrash/></div>
    <h3 style={{fontSize:16,fontWeight:500,marginBottom:8}}>Confirmer la suppression</h3>
    <p style={{fontSize:13,color:t.textSec,marginBottom:"1.5rem",lineHeight:1.5}}>Supprimer définitivement « {name} » ?<br/>Cette action est irréversible.</p>
    <div style={{display:"flex",gap:10,justifyContent:"center"}}>
      <button onClick={onCancel} style={{padding:"9px 22px",border:`0.5px solid ${t.borderSec}`,borderRadius:8,cursor:"pointer",background:"transparent",fontSize:14,fontWeight:500,color:t.text}}>Annuler</button>
      <button onClick={onConfirm} style={{padding:"9px 22px",background:"#E24B4A",color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontSize:14,fontWeight:500}}>Supprimer</button>
    </div>
  </div>);
}

// ─── BARRAGE FORM ─────────────────────────────────────────────────────────────
function BarrageForm({initial,onSave,onCancel,title}){
  const{t}=useTheme();
  const empty={nom:"",prov:"",oued:"",cree:today(),cap:"",niv:"",pct:"",mes:today(),img:""};
  const[form,setForm]=useState(initial||empty);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const inp={width:"100%",padding:"7px 10px",border:`0.5px solid ${t.borderSec}`,borderRadius:8,fontSize:13,fontFamily:"inherit",background:t.inputBg,color:t.text,outline:"none"};
  const lbl={display:"block",fontSize:12,color:t.textSec,marginBottom:5};
  const fd={marginBottom:"0.8rem"};
  const r2={display:"grid",gridTemplateColumns:"1fr 1fr",gap:10};
  return(<div>
    <h3 style={{fontSize:16,fontWeight:500,marginBottom:3}}>{title}</h3>
    <p style={{fontSize:12,color:t.textSec,marginBottom:"1.1rem"}}>{initial?`Modification de ${initial.nom}`:"Remplissez toutes les informations"}</p>
    <div style={fd}><label style={lbl}>Nom du barrage *</label><input style={inp} value={form.nom} onChange={e=>set("nom",e.target.value)} placeholder="ex: Allal El Fassi"/></div>
    <div style={r2}>
      <div style={fd}><label style={lbl}>Province *</label><input style={inp} value={form.prov} onChange={e=>set("prov",e.target.value)} placeholder="ex: Fès-Meknès"/></div>
      <div style={fd}><label style={lbl}>Oued</label><input style={inp} value={form.oued} onChange={e=>set("oued",e.target.value)} placeholder="ex: Sebou"/></div>
    </div>
    <div style={r2}>
      <div style={fd}><label style={lbl}>Date de création</label><input style={inp} type="date" value={form.cree} onChange={e=>set("cree",e.target.value)}/></div>
      <div style={fd}><label style={lbl}>Capacité (Mm³)</label><input style={inp} type="number" value={form.cap} onChange={e=>set("cap",e.target.value)} placeholder="730"/></div>
    </div>
    <div style={r2}>
      <div style={fd}><label style={lbl}>Niveau actuel (m)</label><input style={inp} type="number" step="0.1" value={form.niv} onChange={e=>set("niv",e.target.value)} placeholder="92.4"/></div>
      <div style={fd}><label style={lbl}>Taux remplissage (%)</label><input style={inp} type="number" min="0" max="100" value={form.pct} onChange={e=>set("pct",e.target.value)} placeholder="91"/></div>
    </div>
    <div style={fd}><label style={lbl}>Date de mesure</label><input style={inp} type="date" value={form.mes} onChange={e=>set("mes",e.target.value)}/></div>
    <div style={fd}><label style={lbl}>URL image (optionnel)</label><input style={inp} value={form.img} onChange={e=>set("img",e.target.value)} placeholder="https://..."/></div>
    <div style={{display:"flex",justifyContent:"flex-end",gap:8,marginTop:"1rem"}}>
      <button onClick={onCancel} style={{padding:"7px 14px",border:`0.5px solid ${t.borderSec}`,borderRadius:8,cursor:"pointer",background:"transparent",fontSize:13,color:t.text}}>Annuler</button>
      <button onClick={()=>onSave(form)} style={{padding:"7px 14px",background:"#185FA5",color:"#E6F1FB",border:"none",borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:500}}>Enregistrer</button>
    </div>
  </div>);
}

// ─── DETAIL VIEW ──────────────────────────────────────────────────────────────
function DetailView({b,onClose,onEdit,onDelete}){
  const{t,dark}=useTheme();
  return(<div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
      <div><h3 style={{fontSize:16,fontWeight:500}}>{b.nom}</h3><p style={{fontSize:12,color:t.textSec,marginTop:3}}>{b.oued} — {b.prov}</p></div>
      <button onClick={onClose} style={{padding:"4px 10px",border:`0.5px solid ${t.border}`,borderRadius:8,cursor:"pointer",background:"transparent",fontSize:12,color:t.text}}>Fermer</button>
    </div>
    <img src={b.img||FB} onError={e=>{e.target.src=FB;}} alt={b.nom} style={{width:"100%",height:155,objectFit:"cover",borderRadius:8,marginBottom:"1rem",display:"block"}}/>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:"1rem"}}>
      {[["Date de création",fmtDate(b.cree)],["Capacité totale",`${b.cap} Mm³`],["Niveau actuel",`${b.niv} m`,gc(b.pct)],["Taux de remplissage",`${b.pct}%`,gc(b.pct)]].map(([lbl,val,c])=>(
        <div key={lbl} style={{background:t.bgSec,borderRadius:8,padding:"9px 11px"}}>
          <div style={{fontSize:11,color:t.textSec,marginBottom:3}}>{lbl}</div>
          <div style={{fontSize:14,fontWeight:500,color:c||t.text}}>{val}</div>
        </div>
      ))}
      <div style={{gridColumn:"1/-1",background:t.bgSec,borderRadius:8,padding:"9px 11px"}}>
        <div style={{fontSize:11,color:t.textSec,marginBottom:3}}>Dernière mesure</div>
        <div style={{fontSize:14,fontWeight:500}}>{fmtDate(b.mes)}</div>
      </div>
    </div>
    <div style={{fontSize:12,fontWeight:500,marginBottom:10}}>Historique des niveaux</div>
    {b.hist.map((h,i)=>(
      <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
        <span style={{fontSize:11,color:t.textSec,minWidth:80}}>{fmtDate(h.d)}</span>
        <span style={{fontSize:12,fontWeight:500,minWidth:36,color:gc(h.p)}}>{h.p}%</span>
        <div style={{flex:1,height:4,background:t.bgTer,borderRadius:2}}><div style={{width:`${h.p}%`,height:"100%",borderRadius:2,background:gc(h.p)}}/></div>
      </div>
    ))}
    <div style={{display:"flex",gap:8,marginTop:"1.1rem"}}>
      <button onClick={onEdit} style={{flex:1,padding:"8px 14px",background:"transparent",border:`1.5px solid ${t.borderSec}`,borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:6,justifyContent:"center",color:t.text}}><IconEdit/> Modifier</button>
      <button onClick={onDelete} style={{padding:"8px 14px",background:dark?"#2e0d0d":"#FCEBEB",color:dark?"#F09595":"#791F1F",border:`1.5px solid ${dark?"#5a1a1a":"#F09595"}`,borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:6}}><IconTrash/> Supprimer</button>
    </div>
  </div>);
}

// ─── ACTION BUTTONS ───────────────────────────────────────────────────────────
function ActionButtons({onVoir,onModifier,onSupprimer}){
  const{t,dark}=useTheme();
  return(<div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"nowrap"}}>
    <button onClick={onVoir} style={{padding:"7px 14px",background:dark?"#0C2A4A":"#E6F1FB",color:dark?"#85B7EB":"#0C447C",border:`1.5px solid ${dark?"#1a4a7a":"#85B7EB"}`,borderRadius:7,fontSize:13,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap"}}><IconEye/> Voir</button>
    <button onClick={onModifier} style={{padding:"7px 14px",background:"transparent",color:t.text,border:`1.5px solid ${t.borderSec}`,borderRadius:7,fontSize:13,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap"}}><IconEdit/> Modifier</button>
    <button onClick={onSupprimer} style={{padding:"7px 14px",background:dark?"#2e0d0d":"#FCEBEB",color:dark?"#F09595":"#791F1F",border:`1.5px solid ${dark?"#5a1a1a":"#F09595"}`,borderRadius:7,fontSize:13,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:6,whiteSpace:"nowrap"}}><IconTrash/> Supprimer</button>
  </div>);
}

// ─── MOROCCO MAP COMPONENT (D3 loaded in browser) ─────────────────────────────
function MoroccoMap({ barrages }) {
  const { t, dark } = useTheme();
  const svgRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [tooltip, setTooltip] = useState(null);
  const [paths, setPaths] = useState([]);
  const [points, setPoints] = useState([]);
  const W = 700, H = 480;

  useEffect(() => {
    // Load D3 + TopoJSON from CDN
    const loadScript = (src) => new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });

    async function init() {
      try {
        if (!window.d3) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js");
        if (!window.topojson) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js");

        const world = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then(r => r.json());
        const d3 = window.d3;
        const topo = window.topojson;

        // Morocco is country id 504
        const countries = topo.feature(world, world.objects.countries);
        const morocco = countries.features.find(f => f.id === "504");
        // Also get all countries for background context
        const neighbors = countries.features.filter(f =>
          ["012","724","620","288"].includes(String(f.id).padStart(3,"0")) // Algeria, Spain, Portugal, Mauritania
          || f.id === 504
        );

        // Projection centered on Morocco
        const projection = d3.geoMercator()
          .center([-6, 29])
          .scale(1600)
          .translate([W / 2, H / 2]);

        const path = d3.geoPath().projection(projection);

        // Build paths for all countries (background)
        const allPaths = countries.features.map(f => ({
          id: f.id,
          d: path(f),
          isMaroc: f.id === 504,
        }));
  
        // Project barrage coords
        const projected = barrages.map(b => {
          const [px, py] = projection([b.lng, b.lat]);
          return { ...b, px, py };
        });

        setPaths(allPaths);
        setPoints(projected);
        setReady(true);
      } catch (err) {
        console.error("Map load error:", err);
        setReady("error");
      }
    }
    init();
  }, []);

  const landColor = dark ? "#1e2d1e" : "#d4e8c8";
  const marocColor = dark ? "#1a3a2a" : "#b8d4a0";
  const seaColor = dark ? "#0a1828" : "#a8cce0";
  const borderColor = dark ? "#2a4a3a" : "#8aaa70";
  const marocBorder = dark ? "#4a8a5a" : "#5a8a40";
  const otherLand = dark ? "#161e28" : "#c8d4bc";

  return (
    <div style={{ position: "relative", width: "100%", borderRadius: 12, overflow: "hidden", border: `0.5px solid ${t.border}`, background: seaColor }}
      onClick={() => setTooltip(null)}>
      {!ready && (
        <div style={{ height: H * 0.6, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, color: t.textSec, fontSize: 13 }}>
          <div style={{ width: 32, height: 32, border: `3px solid ${t.border}`, borderTopColor: "#185FA5", borderRadius: "50%", animation: "spin 1s linear infinite" }}/>
          Chargement de la carte…
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      )}
      {ready === "error" && (
        <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: t.textSec, fontSize: 13 }}>
          Carte indisponible (réseau requis)
        </div>
      )}
      {ready === true && (
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block" }}>
          {/* Sea background */}
          <rect width={W} height={H} fill={seaColor}/>

          {/* All countries */}
          {paths.map((p, i) => (
            <path key={i} d={p.d || ""}
              fill={p.isMaroc ? marocColor : otherLand}
              stroke={p.isMaroc ? marocBorder : borderColor}
              strokeWidth={p.isMaroc ? 1.2 : 0.4}
              opacity={p.isMaroc ? 1 : 0.7}
            />
          ))}

          {/* Bassin du Sebou zone highlight */}
          <ellipse cx={points.length > 0 ? points.reduce((s,p)=>s+p.px,0)/points.length : W/2}
            cy={points.length > 0 ? points.reduce((s,p)=>s+p.py,0)/points.length : H/2 - 60}
            rx="110" ry="70"
            fill={dark ? "rgba(24,95,165,0.12)" : "rgba(24,95,165,0.08)"}
            stroke={dark ? "rgba(55,138,221,0.3)" : "rgba(24,95,165,0.25)"}
            strokeWidth="1.5" strokeDasharray="6 3"
          />

          {/* Label bassin */}
          {points.length > 0 && (
            <text
              x={points.reduce((s,p)=>s+p.px,0)/points.length}
              y={points.reduce((s,p)=>s+p.py,0)/points.length - 80}
              textAnchor="middle" fontSize="10" fontStyle="italic"
              fill={dark ? "rgba(55,138,221,0.7)" : "rgba(24,95,165,0.6)"}
            >Bassin du Sebou</text>
          )}

          {/* City labels */}
          {[
            {name:"Rabat",   lng:-6.83, lat:34.02},
            {name:"Casablanca",lng:-7.59,lat:33.57},
            {name:"Fès",     lng:-4.99, lat:34.03},
            {name:"Meknès",  lng:-5.56, lat:33.89},
            {name:"Tanger",  lng:-5.80, lat:35.77},
            {name:"Oujda",   lng:-1.90, lat:34.68},
            {name:"Agadir",  lng:-9.59, lat:30.42},
            {name:"Marrakech",lng:-7.99,lat:31.63},
          ].map(c => {
            const d3=window.d3;
            const proj=d3.geoMercator().center([-6,29]).scale(1600).translate([W/2,H/2]);
            const [cx,cy]=proj([c.lng,c.lat]);
            return(
              <g key={c.name}>
                <circle cx={cx} cy={cy} r="2.5" fill={dark?"#4a5a6a":"#7a8a9a"} opacity="0.8"/>
                <text x={cx+5} y={cy+4} fontSize="8.5" fill={dark?"#7a8a9a":"#506070"} fontWeight="500">{c.name}</text>
              </g>
            );
          })}

          {/* Barrage points */}
          {points.map((b, i) => {
            const isSel = tooltip?.nom === b.nom;
            const r = isSel ? 11 : 9;
            return (
              <g key={b.nom} style={{ cursor: "pointer" }}
                onClick={e => { e.stopPropagation(); setTooltip(isSel ? null : b); }}>
                {/* Pulse ring */}
                <circle cx={b.px} cy={b.py} r={r + 6} fill={gc(b.pct)} opacity={isSel ? 0.3 : 0.12}/>
                {/* Main dot */}
                <circle cx={b.px} cy={b.py} r={r} fill={gc(b.pct)} stroke="#fff" strokeWidth={isSel ? 2.5 : 1.5}/>
                {/* % inside */}
                <text x={b.px} y={b.py + 1} textAnchor="middle" dominantBaseline="middle"
                  fontSize="6.5" fontWeight="700" fill="#fff" style={{ pointerEvents:"none" }}>
                  {b.pct}%
                </text>
                {/* Name above */}
                <text x={b.px} y={b.py - r - 5} textAnchor="middle"
                  fontSize="9" fontWeight="600"
                  fill={dark ? "#e0e8f0" : "#1a2535"}
                  stroke={dark ? "#0f1117" : "#fff"}
                  strokeWidth="3" paintOrder="stroke"
                  style={{ pointerEvents:"none" }}>
                  {b.nom}
                </text>
              </g>
            );
          })}

          {/* Tooltip */}
          {tooltip && (() => {
            const b = tooltip;
            const TW = 172, TH = 120;
            let tx = b.px + 16, ty = b.py - TH / 2;
            if (tx + TW > W - 10) tx = b.px - TW - 16;
            if (ty < 8) ty = 8;
            if (ty + TH > H - 8) ty = H - TH - 8;
            const color = gc(b.pct);
            return (
              <g>
                <line x1={b.px} y1={b.py} x2={tx < b.px ? tx + TW : tx} y2={ty + TH / 2}
                  stroke={color} strokeWidth="1" strokeDasharray="4 3" opacity="0.6"/>
                {/* Shadow */}
                <rect x={tx+2} y={ty+2} width={TW} height={TH} rx="9" fill="rgba(0,0,0,0.15)"/>
                {/* Card */}
                <rect x={tx} y={ty} width={TW} height={TH} rx="9"
                  fill={dark ? "#1a2535" : "#ffffff"}
                  stroke={color} strokeWidth="1.8"/>
                {/* Header */}
                <rect x={tx} y={ty} width={TW} height={26} rx="9" fill={color} opacity="0.95"/>
                <rect x={tx} y={ty+17} width={TW} height={9} fill={color} opacity="0.95"/>
                <text x={tx+10} y={ty+17} fontSize="11" fontWeight="700" fill="#fff">{b.nom}</text>
                <text x={tx+TW-12} y={ty+17} fontSize="13" fill="rgba(255,255,255,0.85)"
                  style={{cursor:"pointer"}} onClick={e=>{e.stopPropagation();setTooltip(null);}}>×</text>
                {/* Rows */}
                {[
                  ["Capacité totale", `${b.cap} Mm³`],
                  ["Date de création", fmtDate(b.cree)],
                  ["Date de mesure", fmtDate(b.mes)],
                  ["Taux", `${b.pct}%`],
                ].map(([lbl, val], i) => (
                  <g key={lbl}>
                    <text x={tx+10} y={ty+38+i*20} fontSize="9" fill={dark?"#8090b0":"#6a7890"}>{lbl}</text>
                    <text x={tx+TW-10} y={ty+38+i*20} fontSize="10" fontWeight="600"
                      fill={i===3 ? color : (dark?"#e0e8f0":"#1a2535")} textAnchor="end">{val}</text>
                  </g>
                ))}
              </g>
            );
          })()}

          {/* Legend */}
          <g transform={`translate(10,${H-54})`}>
            <rect width="148" height="46" rx="7"
              fill={dark?"rgba(10,18,28,0.88)":"rgba(255,255,255,0.92)"}
              stroke={dark?"#2a3a4a":"#ccc"} strokeWidth="0.5"/>
            {[["#1D9E75","Normal (≥70%)"],["#BA7517","Attention (30-69%)"],["#E24B4A","Critique (<30%)"]].map(([c,lbl],i)=>(
              <g key={lbl} transform={`translate(8,${8+i*12})`}>
                <circle r="4" cx="4" cy="4" fill={c}/>
                <text x="13" y="8" fontSize="8.5" fill={dark?"#a0b0c0":"#445566"}>{lbl}</text>
              </g>
            ))}
          </g>

          {/* North */}
          <g transform={`translate(${W-26},22)`}>
            <circle r="14" fill={dark?"rgba(10,18,28,0.75)":"rgba(255,255,255,0.85)"} stroke={dark?"#3a5060":"#aaa"} strokeWidth="0.5"/>
            <text x="0" y="5" textAnchor="middle" fontSize="11" fontWeight="700" fill={dark?"#e0e8f0":"#333"}>N</text>
            <polygon points="0,-11 2,-5 -2,-5" fill={dark?"#e0e8f0":"#333"}/>
          </g>
        </svg>
      )}
    </div>
  );
}

// ─── DASHBOARD PAGE (public) ──────────────────────────────────────────────────
function PageDashboard({ onLogin }) {
  const { t, dark } = useTheme();
  const total = BARRAGES.length;
  const avgPct = Math.round(BARRAGES.reduce((s, b) => s + b.pct, 0) / total);
  const critiques = BARRAGES.filter(b => b.pct < 30).length;
  const normaux = BARRAGES.filter(b => b.pct >= 70).length;
  const attn = total - normaux - critiques;

  return (
    <div>
      <div style={{ padding: "1.25rem 1.5rem", borderBottom: `0.5px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 8 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 500 }}>Dashboard — Bassin du Sebou</h2>
          <p style={{ fontSize: 13, color: t.textSec, marginTop: 4 }}>Carte interactive des barrages · Données mars 2026 · Accès public</p>
        </div>
        <button onClick={onLogin} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#185FA5", color: "#E6F1FB", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>
          <IconLock/> Espace agents
        </button>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderBottom: `0.5px solid ${t.border}` }}>
        {[
          { val: `${avgPct}%`, lbl: "Taux moyen", color: gc(avgPct) },
          { val: normaux, lbl: "Normaux (≥70%)", color: "#1D9E75" },
          { val: attn, lbl: "En attention", color: "#BA7517" },
          { val: critiques, lbl: "Critiques", color: critiques > 0 ? "#E24B4A" : "#1D9E75" },
        ].map(k => (
          <div key={k.lbl} style={{ padding: "1.1rem 1.25rem", borderRight: `0.5px solid ${t.border}` }}>
            <div style={{ fontSize: 26, fontWeight: 500, color: k.color }}>{k.val}</div>
            <div style={{ fontSize: 11, color: t.textSec, marginTop: 3 }}>{k.lbl}</div>
          </div>
        ))}
      </div>

      {/* Map + side */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", minHeight: 500 }}>
        <div style={{ padding: "1.25rem", borderRight: `0.5px solid ${t.border}` }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: t.textSec, letterSpacing: "0.05em", marginBottom: 10 }}>
            CARTE INTERACTIVE — CLIQUEZ SUR UN BARRAGE POUR VOIR SES INFORMATIONS
          </div>
          <MoroccoMap barrages={BARRAGES} />
        </div>

        {/* Side list */}
        <div style={{ padding: "1.25rem", overflowY: "auto" }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: t.textSec, letterSpacing: "0.05em", marginBottom: 12 }}>LISTE DES BARRAGES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {BARRAGES.map(b => {
              const s = gs(b.pct, dark);
              return (
                <div key={b.nom} style={{ padding: "10px 12px", border: `0.5px solid ${t.border}`, borderLeft: `3px solid ${gc(b.pct)}`, borderRadius: 8, background: t.bgSec }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{b.nom}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: gc(b.pct) }}>{b.pct}%</span>
                  </div>
                  <div style={{ height: 4, background: t.bgTer, borderRadius: 2, marginBottom: 5 }}>
                    <div style={{ width: `${b.pct}%`, height: "100%", borderRadius: 2, background: gc(b.pct), transition: "width 0.6s ease" }}/>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 10, color: t.textSec }}>{b.prov}</span>
                    <span style={{ fontSize: 10, padding: "1px 7px", borderRadius: 10, background: s.bg, color: s.color, fontWeight: 500 }}>{s.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 16, padding: "12px", background: t.bgSec, borderRadius: 8, border: `0.5px solid ${t.border}` }}>
            <div style={{ fontSize: 11, color: t.textSec, marginBottom: 4 }}>Pour gérer les données :</div>
            <button onClick={onLogin} style={{ width: "100%", padding: "8px", background: "#185FA5", color: "#E6F1FB", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
              <IconLock/> Connexion agents ABHS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE ACCUEIL ─────────────────────────────────────────────────────────────
function PageAccueil({ onLogin, onDashboard }) {
  const { t, dark } = useTheme();
  return (
    <div>
      <div style={{ position: "relative", height: 300, overflow: "hidden", background: "#042C53" }}>
        <img src="https://cloudfront-eu-central-1.images.arcpublishing.com/le360/OAHGJLEK6ZGK7AUXPXOVR3GTQU.jpeg"
          alt="hero" onError={e => e.target.style.display = "none"}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }}/>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "2rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.12)", border: "0.5px solid rgba(255,255,255,0.25)", borderRadius: 20, padding: "4px 12px", fontSize: 11, color: "rgba(255,255,255,0.9)", marginBottom: 14, width: "fit-content" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#5DCAA5" }}/>
            Bassin du Sebou — Maroc
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 500, color: "#fff", lineHeight: 1.3, marginBottom: 10, maxWidth: 520 }}>
            Gestion hydraulique du bassin versant du Sebou
          </h1>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.78)", maxWidth: 440, lineHeight: 1.7, marginBottom: "1.5rem" }}>
            Suivi en temps réel des niveaux, capacités et alertes hydrologiques — Agence du Bassin Hydraulique du Sebou.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button onClick={onDashboard} style={{ padding: "10px 22px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500, border: "none", background: "#fff", color: "#185FA5" }}>
              Voir la carte interactive
            </button>
            <button onClick={onLogin} style={{ padding: "10px 22px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500, background: "rgba(255,255,255,0.1)", color: "#fff", border: "0.5px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", gap: 6 }}>
              <IconLock/> Espace agents
            </button>
          </div>
        </div>
      </div>

      {/* Métriques */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderBottom: `0.5px solid ${t.border}` }}>
        {[{ val:"84,7%",lbl:"Taux de remplissage",trend:"↑ +48 pts vs 2025",up:true},{val:"3230 Mm³",lbl:"Volume stocké",trend:"↑ sur 4,55 Mm³",up:true},{val:"11",lbl:"Grands barrages",trend:"+ 51 petits barrages"},{val:"0",lbl:"Alertes actives",trend:"Garde Sebou critique",up:false}].map(m=>(
          <div key={m.lbl} style={{ padding: "1.1rem 1.25rem", borderRight: `0.5px solid ${t.border}` }}>
            <div style={{ fontSize: 22, fontWeight: 500 }}>{m.val}</div>
            <div style={{ fontSize: 11, color: t.textSec, marginTop: 3 }}>{m.lbl}</div>
            <div style={{ fontSize: 11, marginTop: 2, color: m.up===true?"#1D9E75":m.up===false?"#E24B4A":t.textTer }}>{m.trend}</div>
          </div>
        ))}
      </div>

      {/* Aperçu carte */}
      <div style={{ padding: "1.25rem", borderBottom: `0.5px solid ${t.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: t.textSec, letterSpacing: "0.05em", marginBottom: 12 }}>APERÇU — CARTE DES BARRAGES</div>
        <MoroccoMap barrages={BARRAGES} />
        <div style={{ marginTop: 10, textAlign: "center" }}>
          <button onClick={onDashboard} style={{ padding: "8px 20px", background: "transparent", border: `0.5px solid ${t.borderSec}`, borderRadius: 8, cursor: "pointer", fontSize: 13, color: t.text }}>
            Ouvrir le dashboard complet →
          </button>
        </div>
      </div>

      {/* Galerie */}
      <div style={{ padding: "1.25rem", borderBottom: `0.5px solid ${t.border}` }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: t.textSec, letterSpacing: "0.05em", marginBottom: 12 }}>GALERIE DU BASSIN</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 8 }}>
          {BARRAGES.map(b => (
            <div key={b.nom} style={{ borderRadius: 10, overflow: "hidden", border: `0.5px solid ${t.border}`, background: t.bgSec }}>
              <img src={b.img} alt={b.nom} onError={e=>e.target.src=FB} style={{ width: "100%", height: 100, objectFit: "cover", display: "block" }}/>
              <div style={{ padding: "7px 10px" }}>
                <div style={{ fontSize: 12, fontWeight: 500 }}>{b.nom}</div>
                <div style={{ fontSize: 11, color: t.textSec, marginTop: 1 }}>{b.pct}% · {b.prov}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <p style={{ fontSize: 11, color: t.textTer }}>Agence du Bassin Hydraulique du Sebou (ABHS) — Données mars 2026</p>
        <p style={{ fontSize: 11, color: t.textTer }}>Superficie bassin : 40 000 km²</p>
      </div>
    </div>
  );
}

// ─── PAGE LOGIN ───────────────────────────────────────────────────────────────
function PageLogin({ onSuccess }) {
  const { t } = useTheme();
  const [user, setUser] = useState("admin@abhs.ma");
  const [pass, setPass] = useState("1234");
  const [err, setErr] = useState(false);
  const inp = { width: "100%", padding: "8px 11px", border: `0.5px solid ${t.borderSec}`, borderRadius: 8, fontSize: 13, fontFamily: "inherit", background: t.inputBg, color: t.text, outline: "none", marginTop: 5 };
  const go = () => {
    if ((user.includes("admin") || user === "admin@abhs.ma") && (pass === "1234" || pass === "admin")) { setErr(false); onSuccess(user); }
    else setErr(true);
  };
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 520 }}>
      <div style={{ background: "#042C53", padding: "2.5rem 2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <h2 style={{ fontSize: 22, fontWeight: 500, color: "#fff", marginBottom: 10 }}>Espace agents ABHS</h2>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.6, marginBottom: "1.5rem" }}>Accès réservé aux agents de l'Agence du Bassin Hydraulique du Sebou pour la gestion des données.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {["Gestion des fiches barrages","Ajout, modification, suppression","Historique des niveaux","Rapports et alertes"].map(f=>(
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "rgba(255,255,255,0.8)" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#5DCAA5", flexShrink: 0 }}/>{f}
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "2.5rem 2rem", display: "flex", alignItems: "center", justifyContent: "center", background: t.bg }}>
        <div style={{ width: "100%", maxWidth: 300 }}>
          <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Connexion</div>
          <div style={{ fontSize: 13, color: t.textSec, marginBottom: "1.5rem" }}>Identifiants agents ABHS</div>
          {err && <div style={{ fontSize: 12, color: "#791F1F", background: "#FCEBEB", borderRadius: 8, padding: "8px 12px", marginBottom: "1rem" }}>Identifiants incorrects.</div>}
          <div style={{ marginBottom: "1rem" }}><label style={{ fontSize: 12, color: t.textSec }}>Identifiant</label><input style={inp} value={user} onChange={e=>setUser(e.target.value)}/></div>
          <div style={{ marginBottom: "1rem" }}><label style={{ fontSize: 12, color: t.textSec }}>Mot de passe</label><input style={inp} type="password" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}/></div>
          <button onClick={go} style={{ width: "100%", padding: 9, background: "#185FA5", color: "#E6F1FB", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500 }}>Se connecter</button>
          <p style={{ textAlign: "center", fontSize: 11, color: t.textTer, marginTop: 10 }}>admin@abhs.ma · 1234</p>
        </div>
      </div>
    </div>
  );
}

// ─── PAGE BARRAGES ────────────────────────────────────────────────────────────
function PageBarrages({ showToast }) {
  const { t, dark } = useTheme();
  const [barrages, setBarrages] = useState(BARRAGES);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [modal, setModal] = useState(null);

  const filtered = barrages.filter(b => {
    const q = search.toLowerCase();
    const mq = b.nom.toLowerCase().includes(q) || b.prov.toLowerCase().includes(q) || (b.oued||"").toLowerCase().includes(q);
    const mf = !filter||(filter==="ok"&&b.pct>=70)||(filter==="warn"&&b.pct>=30&&b.pct<70)||(filter==="low"&&b.pct<30);
    return mq && mf;
  });

  const ri = fi => barrages.indexOf(filtered[fi]);

  const handleSave = (form) => {
    const pct = Math.min(100, Math.max(0, parseFloat(form.pct)||0));
    const obj = { nom:form.nom, prov:form.prov, oued:form.oued, cree:form.cree, cap:parseFloat(form.cap)||0, niv:parseFloat(form.niv)||0, pct, mes:form.mes, img:form.img||FB, lat:34, lng:-5, hist:[] };
    if (modal.type === "edit") {
      const r = ri(modal.idx);
      obj.hist = [{d:obj.mes,p:pct},...(barrages[r].hist||[]).slice(0,3)];
      setBarrages(prev=>{const n=[...prev];n[r]=obj;return n;});
      showToast("Barrage modifié avec succès");
    } else {
      obj.hist = [{d:obj.mes,p:pct}];
      setBarrages(prev=>[...prev,obj]);
      showToast("Barrage ajouté avec succès");
    }
    setModal(null);
  };

  const handleDelete = () => {
    const r = ri(modal.idx);
    const nom = barrages[r].nom;
    setBarrages(prev=>prev.filter((_,i)=>i!==r));
    showToast(`« ${nom} » supprimé`,"danger");
    setModal(null);
  };

  const inp={padding:"7px 11px",border:`0.5px solid ${t.borderSec}`,borderRadius:8,background:t.inputBg,color:t.text,fontSize:12,fontFamily:"inherit"};
  const th={padding:"10px 14px",textAlign:"left",fontSize:11,fontWeight:500,color:t.textSec,borderBottom:`0.5px solid ${t.border}`,letterSpacing:"0.04em",whiteSpace:"nowrap",background:t.bgSec};
  const td={padding:"12px 14px",borderBottom:`0.5px solid ${t.border}`,verticalAlign:"middle"};

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"1.25rem",borderBottom:`0.5px solid ${t.border}`,flexWrap:"wrap",gap:8}}>
        <h2 style={{fontSize:20,fontWeight:500}}>Gestion des barrages</h2>
        <button onClick={()=>setModal({type:"add"})} style={{padding:"8px 18px",background:"#185FA5",color:"#E6F1FB",border:"none",borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:500}}>+ Ajouter un barrage</button>
      </div>
      <div style={{padding:"0.75rem 1.25rem",display:"flex",gap:8,flexWrap:"wrap",borderBottom:`0.5px solid ${t.border}`}}>
        <input style={{...inp,flex:1,minWidth:150}} placeholder="Rechercher…" value={search} onChange={e=>setSearch(e.target.value)}/>
        <select style={inp} value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">Tous les états</option>
          <option value="ok">Normal (≥70%)</option>
          <option value="warn">Attention (30–69%)</option>
          <option value="low">Critique (&lt;30%)</option>
        </select>
      </div>
      <div style={{overflowX:"auto",padding:"0 1.25rem 2rem"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13,minWidth:820}}>
          <thead><tr><th style={th}>Barrage</th><th style={th}>Province</th><th style={th}>Date création</th><th style={th}>Capacité</th><th style={th}>Niveau / Taux</th><th style={th}>Date mesure</th><th style={th}>État</th><th style={{...th,minWidth:280}}>Actions</th></tr></thead>
          <tbody>
            {filtered.length===0?<tr><td colSpan={8} style={{...td,textAlign:"center",color:t.textSec,padding:"2rem"}}>Aucun résultat</td></tr>
              :filtered.map((b,fi)=>{
                const s=gs(b.pct,dark);
                return(<tr key={b.nom+fi} onMouseEnter={e=>e.currentTarget.style.background=t.rowHover} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{...td,fontWeight:500}}>{b.nom}</td>
                  <td style={{...td,color:t.textSec}}>{b.prov}</td>
                  <td style={{...td,color:t.textSec,fontSize:12}}>{fmtDate(b.cree)}</td>
                  <td style={td}>{b.cap} Mm³</td>
                  <td style={td}><span style={{fontWeight:500,color:gc(b.pct)}}>{b.niv} m · {b.pct}%</span><div style={{height:4,background:t.bgTer,borderRadius:2,marginTop:5,width:80}}><div style={{width:`${b.pct}%`,height:"100%",borderRadius:2,background:gc(b.pct)}}/></div></td>
                  <td style={{...td,color:t.textSec,fontSize:12}}>{fmtDate(b.mes)}</td>
                  <td style={td}><span style={{display:"inline-block",fontSize:11,padding:"3px 10px",borderRadius:20,fontWeight:500,background:s.bg,color:s.color}}>{s.label}</span></td>
                  <td style={td}><ActionButtons onVoir={()=>setModal({type:"detail",idx:fi})} onModifier={()=>setModal({type:"edit",idx:fi})} onSupprimer={()=>setModal({type:"delete",idx:fi})}/></td>
                </tr>);
              })}
          </tbody>
        </table>
      </div>
      <Modal show={modal?.type==="add"} onClose={()=>setModal(null)}><BarrageForm title="Ajouter un barrage" onSave={handleSave} onCancel={()=>setModal(null)}/></Modal>
      <Modal show={modal?.type==="edit"} onClose={()=>setModal(null)}>{modal?.type==="edit"&&<BarrageForm title="Modifier le barrage" initial={filtered[modal.idx]} onSave={handleSave} onCancel={()=>setModal(null)}/>}</Modal>
      <Modal show={modal?.type==="detail"} onClose={()=>setModal(null)}>{modal?.type==="detail"&&<DetailView b={filtered[modal.idx]} onClose={()=>setModal(null)} onEdit={()=>setModal({type:"edit",idx:modal.idx})} onDelete={()=>setModal({type:"delete",idx:modal.idx})}/>}</Modal>
      <Modal show={modal?.type==="delete"} onClose={()=>setModal(null)} maxWidth={360}>{modal?.type==="delete"&&<ConfirmDelete name={filtered[modal.idx]?.nom} onCancel={()=>setModal(null)} onConfirm={handleDelete}/>}</Modal>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function Apggp() {
  const [dark, setDark] = useState(()=>{try{return localStorage.getItem("sebou-dark")==="true";}catch{return false;}});
  const [page, setPage] = useState("accueil");
  const [logged, setLogged] = useState(false);
  const [userInitials, setUserInitials] = useState("AB");
  const [toast, showToast] = useToast();
  const t = getTheme(dark);

  useEffect(()=>{try{localStorage.setItem("sebou-dark",dark);}catch{}}, [dark]);

  const goPage = p => {
    if (p === "barrages" && !logged) { setPage("login"); return; }
    setPage(p);
  };
  const handleLogin = user => { setLogged(true); setUserInitials(user.substring(0,2).toUpperCase()); showToast("Bienvenue — Espace agents ABHS"); setPage("barrages"); };
  const handleLogout = () => { setLogged(false); setPage("accueil"); };

  const NL = (p, label) => (
    <div onClick={() => goPage(p)} style={{ fontSize: 13, padding: "13px 11px", cursor: "pointer", color: page===p ? t.text : t.textSec, borderBottom: `2px solid ${page===p ? "#185FA5" : "transparent"}`, marginBottom: -0.5, whiteSpace: "nowrap", userSelect: "none" }}>
      {label}
    </div>
  );

  return (
    <ThemeContext.Provider value={{ t, dark }}>
      <div style={{ minHeight: "100vh", background: t.bg, color: t.text, transition: "background 0.2s, color 0.2s" }}>
        {/* NAV */}
        <nav style={{ display: "flex", alignItems: "center", borderBottom: `0.5px solid ${t.border}`, padding: "0 1.25rem", background: t.navBg, position: "sticky", top: 0, zIndex: 50 }}>
          <div onClick={() => setPage("accueil")} style={{ display: "flex", alignItems: "center", gap: 8, padding: "13px 0", marginRight: 16, cursor: "pointer" }}>
            <div style={{ width: 28, height: 28, background: "#185FA5", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              <img src="https://www.anzarconseil.ma/wp-content/uploads/2018/11/008.jpg" style={{ width: "70px", height: "40px", borderRadius: "4px" }}/>
            </div>
            <span style={{ fontSize: 15, fontWeight: 500 }}>ABH<span style={{ color: "#185FA5" }}>S</span></span>
          </div>
          <div style={{ display: "flex", flex: 1 }}>
            {NL("accueil", "Accueil")}
            {NL("dashboard", "Dashboard")}
            {logged && NL("barrages", "Barrages")}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={() => setDark(d => !d)} style={{ width: 34, height: 34, borderRadius: 8, border: `0.5px solid ${t.borderSec}`, background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: t.textSec }}>
              {dark ? <IconSun/> : <IconMoon/>}
            </button>
            {logged ? (
              <>
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: t.accentBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500, color: t.accent }}>{userInitials}</div>
                <button onClick={handleLogout} style={{ fontSize: 12, padding: "5px 13px", borderRadius: 6, border: `0.5px solid ${t.borderSec}`, cursor: "pointer", background: "transparent", color: t.text }}>Quitter</button>
              </>
            ) : (
              <button onClick={() => setPage("login")} style={{ fontSize: 12, padding: "5px 13px", borderRadius: 6, border: "none", cursor: "pointer", background: "#185FA5", color: "#E6F1FB", fontWeight: 500, display: "flex", alignItems: "center", gap: 5 }}>
                <IconLock/> Login
              </button>
            )}
          </div>
        </nav>

        {page === "accueil"   && <PageAccueil onLogin={() => setPage("login")} onDashboard={() => setPage("dashboard")}/>}
        {page === "dashboard" && <PageDashboard onLogin={() => setPage("login")}/>}
        {page === "login"     && <PageLogin onSuccess={handleLogin}/>}
        {page === "barrages"  && <PageBarrages showToast={showToast}/>}

        <Toast msg={toast.msg} type={toast.type}/>
      </div>
    </ThemeContext.Provider>
  );
}
