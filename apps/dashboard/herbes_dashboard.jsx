import { useState, useCallback } from "react";
import * as XLSX from "xlsx";

// ── Static data matching the XLSX (used as default / fallback) ─────────────
const DEFAULT_HERBS = [
  { emoji:"🌿", name:"Ciboulette", latin:"Allium schoenoprasum", cuisine:"Universel — soupes asiatiques, gyoza, omelettes japonaises, raïta indien", difficulty:"Très facile", ph:"6.0–6.5", ec:"1.8–2.4", temp:"< 22", light:"14–16", start:"Semis", notes:"Repousse indéfiniment après coupe. Très tolérant. Idéal pour débuter.", bac:"Bac D", tags:["universel"] },
  { emoji:"🌿", name:"Basilic sacré (Tulsi)", latin:"Ocimum tenuiflorum", cuisine:"Inde : dals, currys, kadha, tisanes. Thaïlande : pad kra pao", difficulty:"Très facile", ph:"5.5–6.5", ec:"1.0–1.6", temp:"< 22", light:"14–16", start:"Semis / Bouture", notes:"Même culture que basilic commun. Pincer souvent pour éviter le bolting.", bac:"Bac A", tags:["inde","asie"] },
  { emoji:"🌱", name:"Persil plat", latin:"Petroselinum crispum", cuisine:"Universel — Moyen-Orient : tabboulé, chimichurri, sauces. Finition.", difficulty:"Facile", ph:"5.5–6.5", ec:"0.8–2.0", temp:"< 22", light:"14–16", start:"Semis", notes:"Germination lente (12–29 j). Tremper les graines 12 h avant semis.", bac:"Bac A", tags:["universel","moyen-orient"] },
  { emoji:"🍃", name:"Menthe", latin:"Mentha sp.", cuisine:"Inde : chutney, lassi, biryanis. Asie : rouleaux, pho. Thé marocain.", difficulty:"Facile", ph:"5.5–6.0", ec:"2.0–2.4", temp:"< 22", light:"14–16", start:"Bouture", notes:"⚠ Réservoir ISOLÉ obligatoire — racines envahissantes.", bac:"Bac B", tags:["inde","asie","universel"] },
  { emoji:"🌿", name:"Basilic thaï", latin:"Ocimum basilicum var. thyrsiflora", cuisine:"Asie SE — currys verts thaïs, pho, pad thaï, bo luc lac, woks.", difficulty:"Facile", ph:"5.5–6.5", ec:"1.2–2.0", temp:"< 22", light:"14–16", start:"Semis / Bouture", notes:"Arôme anis/réglisse. Résistant à la cuisson. Tiges violettes. Compatible avec Tulsi.", bac:"Bac A", tags:["asie"] },
  { emoji:"🌿", name:"Thym", latin:"Thymus vulgaris", cuisine:"Universel — rôtis, marinades, cuisine caribéenne (jerk), bouillons.", difficulty:"Facile", ph:"5.5–7.0", ec:"0.8–1.6", temp:"< 22", light:"12–14", start:"Semis / Bouture", notes:"Croissance lente (8–10 sem.) mais vivace 2–3 ans. Niveau eau SOUS le panier-filet.", bac:"Bac D", tags:["universel"] },
  { emoji:"🍋", name:"Citronnelle", latin:"Cymbopogon citratus", cuisine:"Asie SE — tom kha, laksa, curry de coco, bouillons, marinades, tisanes.", difficulty:"Facile", ph:"5.5–6.5", ec:"1.5–2.5", temp:"> 20", light:"14–16", start:"Bouture (tige)", notes:"Démarrer d'une tige de supermarché dans un verre d'eau. Grand DWC isolé. Chaleur > 20°C. Atteint 1 m+.", bac:"Bac C", tags:["asie"] },
  { emoji:"🍃", name:"Shiso (Perilla)", latin:"Perilla frutescens", cuisine:"Japon : sashimi, onigiri, tempura. Corée : ssam, kimchi. Vietnam : rouleaux.", difficulty:"Facile", ph:"5.5–6.5", ec:"1.2–1.8", temp:"< 22", light:"14–16", start:"Semis", notes:"Introuvable en grande surface → fort intérêt à cultiver. Variété verte (aoshiso) ou rouge (beshiso).", bac:"Bac F", tags:["asie"] },
  { emoji:"🌳", name:"Livèche", latin:"Levisticum officinale", cuisine:"Europe/M-O — bouillons riches, ramen maison, soupes asiatiques. Goût céleri fort.", difficulty:"Intermédiaire", ph:"6.0–7.0", ec:"1.4–2.0", temp:"< 22", light:"12–14", start:"Semis", notes:"Vivace robuste, peut atteindre 1.5–2 m. Grand DWC 20+ L. Hauteur 80–100 cm minimum.", bac:"Bac E", tags:["universel","asie"] },
  { emoji:"🍃", name:"Feuille de kaffir lime", latin:"Citrus hystrix", cuisine:"Asie SE — currys verts thaïs, rendang, laksa, soupes thaïlandaises.", difficulty:"Intermédiaire", ph:"5.5–6.5", ec:"N/A", temp:"—", light:"14–16", start:"Plant pépinière", notes:"CULTURE EN POT (pas DWC). Petit agrume, vit des années. Achetez un jeune plant en pépinière.", bac:"Pot", tags:["asie"] },
];

const DIFF_META = {
  "Très facile": { color:"#155724", bg:"#d4edda", dot:"#28a745" },
  "Facile":       { color:"#155724", bg:"#d4edda", dot:"#28a745" },
  "Intermédiaire":{ color:"#856404", bg:"#fff3cd", dot:"#ffc107" },
  "Difficile":    { color:"#721c24", bg:"#f8d7da", dot:"#dc3545" },
};

const TAG_META = {
  "asie":       { label:"Asie", color:"#185FA5", bg:"#E6F1FB" },
  "inde":       { label:"Inde", color:"#854F0B", bg:"#FAEEDA" },
  "universel":  { label:"Universel", color:"#3B6D11", bg:"#EAF3DE" },
  "moyen-orient":{ label:"M-O", color:"#5B3A8E", bg:"#EDE7F6" },
};

// ── Styles ─────────────────────────────────────────────────────────────────
const S = {
  app: { fontFamily:"'Segoe UI', system-ui, sans-serif", background:"#f7faf7", minHeight:"100vh", color:"#1a1a1a" },
  header: { background:"linear-gradient(135deg, #1F6B3E 0%, #2E8B57 60%, #3aad6e 100%)", padding:"2rem 2rem 1.6rem", color:"#fff" },
  headerInner: { maxWidth:1100, margin:"0 auto" },
  title: { fontSize:"1.85rem", fontWeight:700, letterSpacing:"-0.02em", margin:0, display:"flex", alignItems:"center", gap:"0.5rem" },
  subtitle: { fontSize:"0.9rem", opacity:0.8, marginTop:"0.3rem", fontStyle:"italic" },
  uploadArea: { marginTop:"1rem", display:"flex", alignItems:"center", gap:"0.75rem" },
  uploadBtn: { background:"rgba(255,255,255,0.2)", border:"1.5px dashed rgba(255,255,255,0.6)", color:"#fff", borderRadius:8, padding:"0.4rem 1rem", fontSize:"0.82rem", cursor:"pointer", transition:"background 0.2s" },
  uploadBadge: { background:"rgba(255,255,255,0.15)", borderRadius:6, padding:"0.25rem 0.7rem", fontSize:"0.78rem", opacity:0.9 },
  main: { maxWidth:1100, margin:"0 auto", padding:"1.5rem 2rem" },
  controls: { display:"flex", gap:"0.75rem", marginBottom:"1.25rem", flexWrap:"wrap", alignItems:"center" },
  search: { flex:1, minWidth:200, padding:"0.55rem 1rem", borderRadius:8, border:"1.5px solid #d0e8d8", fontSize:"0.9rem", background:"#fff", outline:"none" },
  filterBtn: { padding:"0.45rem 0.9rem", borderRadius:20, border:"1.5px solid #d0e8d8", background:"#fff", fontSize:"0.82rem", cursor:"pointer", transition:"all 0.15s", fontWeight:500 },
  filterBtnActive: { background:"#1F6B3E", color:"#fff", borderColor:"#1F6B3E" },
  viewToggle: { display:"flex", border:"1.5px solid #d0e8d8", borderRadius:8, overflow:"hidden" },
  viewBtn: { padding:"0.45rem 0.8rem", border:"none", background:"#fff", cursor:"pointer", fontSize:"0.82rem", transition:"background 0.15s" },
  viewBtnActive: { background:"#1F6B3E", color:"#fff" },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px, 1fr))", gap:"1rem" },
  card: { background:"#fff", borderRadius:14, border:"1px solid #e0edd8", padding:"1.1rem 1.2rem", transition:"box-shadow 0.2s, transform 0.15s", cursor:"pointer", display:"flex", flexDirection:"column", gap:"0.6rem" },
  cardHover: { boxShadow:"0 8px 24px rgba(31,107,62,0.13)", transform:"translateY(-2px)" },
  cardTop: { display:"flex", alignItems:"flex-start", gap:"0.7rem" },
  emojiBox: { fontSize:"1.8rem", lineHeight:1, flexShrink:0 },
  cardName: { fontWeight:700, fontSize:"1rem", lineHeight:1.2, color:"#1a1a1a" },
  cardLatin: { fontSize:"0.75rem", color:"#888", fontStyle:"italic", marginTop:"0.15rem" },
  tags: { display:"flex", gap:"0.4rem", flexWrap:"wrap" },
  tag: { fontSize:"0.7rem", fontWeight:600, padding:"0.15rem 0.5rem", borderRadius:10 },
  badge: { display:"inline-block", fontSize:"0.72rem", fontWeight:700, padding:"0.2rem 0.6rem", borderRadius:20 },
  cuisine: { fontSize:"0.82rem", color:"#444", lineHeight:1.4 },
  params: { display:"flex", gap:"0.5rem", flexWrap:"wrap" },
  param: { background:"#f0f7f2", borderRadius:6, padding:"0.2rem 0.55rem", fontSize:"0.75rem", color:"#2d6a4f", fontWeight:600 },
  notes: { fontSize:"0.78rem", color:"#666", lineHeight:1.45, borderTop:"1px solid #eef4ee", paddingTop:"0.5rem", marginTop:"0.1rem" },
  bacTag: { fontSize:"0.7rem", background:"#e6f1fb", color:"#185FA5", fontWeight:700, padding:"0.15rem 0.5rem", borderRadius:8 },
  // TABLE VIEW
  table: { width:"100%", borderCollapse:"collapse", background:"#fff", borderRadius:12, overflow:"hidden", boxShadow:"0 2px 12px rgba(31,107,62,0.07)" },
  th: { background:"#1F6B3E", color:"#fff", padding:"0.65rem 0.9rem", fontSize:"0.8rem", fontWeight:700, textAlign:"left", whiteSpace:"nowrap" },
  td: { padding:"0.7rem 0.9rem", fontSize:"0.82rem", borderBottom:"1px solid #eef4ee", verticalAlign:"middle" },
  trEven: { background:"#f7faf7" },
  trOdd: { background:"#fff" },
  count: { fontSize:"0.82rem", color:"#888", marginLeft:"auto" },
};

function DiffBadge({ level }) {
  const m = DIFF_META[level] || { color:"#333", bg:"#eee", dot:"#999" };
  return <span style={{ ...S.badge, background:m.bg, color:m.color }}>{level}</span>;
}

function TagPill({ tag }) {
  const m = TAG_META[tag] || { label:tag, color:"#555", bg:"#eee" };
  return <span style={{ ...S.tag, background:m.bg, color:m.color }}>{m.label}</span>;
}

function HerbCard({ herb }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{ ...S.card, ...(hov ? S.cardHover : {}) }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={S.cardTop}>
        <div style={S.emojiBox}>{herb.emoji}</div>
        <div style={{ flex:1 }}>
          <div style={S.cardName}>{herb.name}</div>
          <div style={S.cardLatin}>{herb.latin}</div>
        </div>
        <DiffBadge level={herb.difficulty} />
      </div>
      <div style={S.tags}>
        {(herb.tags || []).map(t => <TagPill key={t} tag={t} />)}
        <span style={S.bacTag}>{herb.bac}</span>
      </div>
      <div style={S.cuisine}>{herb.cuisine}</div>
      <div style={S.params}>
        <span style={S.param}>pH {herb.ph}</span>
        <span style={S.param}>EC {herb.ec}</span>
        {herb.light && <span style={S.param}>💡 {herb.light} h/j</span>}
        {herb.start && <span style={{ ...S.param, background:"#fdf3e7", color:"#854F0B" }}>{herb.start}</span>}
      </div>
      {herb.notes && <div style={S.notes}>{herb.notes}</div>}
    </div>
  );
}

function HerbRow({ herb, idx }) {
  return (
    <tr style={idx % 2 === 0 ? S.trEven : S.trOdd}>
      <td style={S.td}>{herb.emoji} <strong>{herb.name}</strong><br/><span style={{ fontSize:"0.72rem", color:"#888", fontStyle:"italic" }}>{herb.latin}</span></td>
      <td style={S.td}><DiffBadge level={herb.difficulty} /></td>
      <td style={S.td}>{(herb.tags||[]).map(t=><TagPill key={t} tag={t} />)}</td>
      <td style={S.td}><span style={S.param}>pH {herb.ph}</span></td>
      <td style={S.td}><span style={S.param}>EC {herb.ec}</span></td>
      <td style={S.td}><span style={S.bacTag}>{herb.bac}</span></td>
      <td style={{ ...S.td, fontSize:"0.78rem", color:"#555", maxWidth:260 }}>{herb.cuisine}</td>
    </tr>
  );
}

export default function App() {
  const [herbs, setHerbs] = useState(DEFAULT_HERBS);
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("tous");
  const [view, setView] = useState("grid"); // grid | table
  const [fileName, setFileName] = useState("données intégrées");

  const handleFile = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const wb = XLSX.read(ev.target.result, { type:"array" });
        const ws = wb.Sheets["Herbes_1er_Cycle"];
        if (!ws) { alert("Feuille 'Herbes_1er_Cycle' introuvable."); return; }
        const rows = XLSX.utils.sheet_to_json(ws, { header:1, defval:"" });
        // Row 0-2: titres, row 3: headers, rows 4+: data
        const dataRows = rows.slice(4).filter(r => r[1]);
        const parsed = dataRows.map(r => ({
          emoji: r[0] || "🌿",
          name: r[1] || "",
          latin: r[2] || "",
          cuisine: r[3] || "",
          difficulty: r[4] || "Facile",
          ph: r[5] || "—",
          ec: r[6] || "—",
          temp: r[7] || "—",
          light: r[8] || "—",
          start: r[9] || "—",
          notes: r[10] || "",
          bac: "—",
          tags: guessTags(r[3] || ""),
        }));
        if (parsed.length > 0) setHerbs(parsed);
      } catch(err) { alert("Erreur de lecture du fichier XLSX."); }
    };
    reader.readAsArrayBuffer(file);
  }, []);

  function guessTags(cuisine) {
    const c = cuisine.toLowerCase();
    const tags = [];
    if (c.includes("inde") || c.includes("india") || c.includes("dal") || c.includes("curry") || c.includes("biryani")) tags.push("inde");
    if (c.includes("asie") || c.includes("thai") || c.includes("japon") || c.includes("coré") || c.includes("vietnam") || c.includes("pho") || c.includes("wok")) tags.push("asie");
    if (c.includes("moyen") || c.includes("tabboulé") || c.includes("chimichurri")) tags.push("moyen-orient");
    if (tags.length === 0 || c.includes("universel")) tags.push("universel");
    return [...new Set(tags)];
  }

  const filtered = herbs.filter(h => {
    const q = query.toLowerCase();
    const matchQ = !q || h.name.toLowerCase().includes(q) || h.latin.toLowerCase().includes(q) || h.cuisine.toLowerCase().includes(q);
    const matchT = activeTag === "tous" || (h.tags||[]).includes(activeTag);
    return matchQ && matchT;
  });

  const allTags = ["tous", "asie", "inde", "universel", "moyen-orient"];

  return (
    <div style={S.app}>
      {/* HEADER */}
      <header style={S.header}>
        <div style={S.headerInner}>
          <h1 style={S.title}>🌿 Mon Jardin Hydroponique</h1>
          <p style={S.subtitle}>Herbes aromatiques — 1er cycle · DWC intérieur · août 2026</p>
          <div style={S.uploadArea}>
            <label style={S.uploadBtn}>
              📂 Charger mon fichier XLSX
              <input type="file" accept=".xlsx,.xls" style={{ display:"none" }} onChange={handleFile} />
            </label>
            <span style={S.uploadBadge}>Source : {fileName}</span>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main style={S.main}>
        {/* Contrôles */}
        <div style={S.controls}>
          <input style={S.search} placeholder="🔍 Rechercher une herbe, une cuisine..." value={query} onChange={e => setQuery(e.target.value)} />
          {allTags.map(t => (
            <button key={t} style={{ ...S.filterBtn, ...(activeTag === t ? S.filterBtnActive : {}) }}
              onClick={() => setActiveTag(t)}>
              {t === "tous" ? "Toutes" : TAG_META[t]?.label || t}
            </button>
          ))}
          <span style={S.count}>{filtered.length} herbe{filtered.length !== 1 ? "s" : ""}</span>
          <div style={S.viewToggle}>
            <button style={{ ...S.viewBtn, ...(view === "grid" ? S.viewBtnActive : {}) }} onClick={() => setView("grid")}>⊞ Fiches</button>
            <button style={{ ...S.viewBtn, ...(view === "table" ? S.viewBtnActive : {}) }} onClick={() => setView("table")}>☰ Tableau</button>
          </div>
        </div>

        {/* VUE GRILLE */}
        {view === "grid" && (
          <div style={S.grid}>
            {filtered.map(h => <HerbCard key={h.name} herb={h} />)}
          </div>
        )}

        {/* VUE TABLEAU */}
        {view === "table" && (
          <div style={{ overflowX:"auto" }}>
            <table style={S.table}>
              <thead>
                <tr>
                  {["Herbe","Difficulté","Cuisine","pH","EC","Bac","Usage culinaire"].map(h =>
                    <th key={h} style={S.th}>{h}</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((h, i) => <HerbRow key={h.name} herb={h} idx={i} />)}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"3rem", color:"#aaa", fontSize:"1rem" }}>
            Aucune herbe ne correspond à votre recherche.
          </div>
        )}

        {/* LÉGENDE DIFFICULTÉS */}
        <div style={{ marginTop:"2rem", padding:"1rem 1.25rem", background:"#fff", borderRadius:10, border:"1px solid #e0edd8", display:"flex", gap:"1.5rem", flexWrap:"wrap", alignItems:"center" }}>
          <span style={{ fontSize:"0.78rem", color:"#888", fontWeight:600 }}>DIFFICULTÉ :</span>
          {Object.entries(DIFF_META).map(([k, m]) => (
            <span key={k} style={{ display:"flex", alignItems:"center", gap:"0.35rem", fontSize:"0.78rem" }}>
              <span style={{ width:9, height:9, borderRadius:"50%", background:m.dot, display:"inline-block" }}></span>
              {k}
            </span>
          ))}
          <span style={{ fontSize:"0.78rem", color:"#888", marginLeft:"auto" }}>💡 Chargez votre fichier XLSX pour mettre à jour les données</span>
        </div>
      </main>
    </div>
  );
}
