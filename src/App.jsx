import { useState, useEffect } from "react";

const COLORS = {
  bg: "#0D1117",
  surface: "#161B22",
  card: "#1C2333",
  border: "#30363D",
  accent: "#58A6FF",
  accentGreen: "#3FB950",
  accentAmber: "#D29922",
  accentRed: "#F85149",
  accentPurple: "#BC8CFF",
  accentTeal: "#39D0D8",
  text: "#E6EDF3",
  textMuted: "#8B949E",
  textDim: "#484F58",
};

const modules = [
  { id: "dashboard", label: "Tableau de bord", icon: "⬡" },
  { id: "tickets", label: "Tickets", icon: "◈" },
  { id: "onboarding", label: "Onboarding", icon: "◉" },
  { id: "parc", label: "Parc Informatique", icon: "▣" },
  { id: "docs", label: "Modes Opératoires", icon: "≡" },
  { id: "access", label: "Accès & Droits", icon: "◎" },
  { id: "supervision", label: "Supervision", icon: "◈" },
  { id: "reseau", label: "Réseau", icon: "⬡" },
];

const initialTickets = [
  { id: "TK-001", titre: "Écran noir au démarrage", demandeur: "Marie Dupont", priorite: "haute", statut: "En cours", categorie: "Matériel", date: "2025-05-18" },
  { id: "TK-002", titre: "Accès Teams refusé", demandeur: "Jean Martin", priorite: "moyenne", statut: "Ouvert", categorie: "Accès", date: "2025-05-18" },
  { id: "TK-003", titre: "Imprimante hors ligne", demandeur: "Sophie Bernard", priorite: "basse", statut: "Résolu", categorie: "Matériel", date: "2025-05-17" },
  { id: "TK-004", titre: "VPN ne se connecte pas", demandeur: "Luc Moreau", priorite: "haute", statut: "En cours", categorie: "Réseau", date: "2025-05-17" },
  { id: "TK-005", titre: "MAJ Windows bloquée", demandeur: "Anna Petit", priorite: "moyenne", statut: "Ouvert", categorie: "Logiciel", date: "2025-05-16" },
];

const initialOnboarding = [
  { id: 1, nom: "Clara Fontaine", poste: "Chargée Marketing", dateArrivee: "2025-05-20", etapes: { email: true, badge: true, pc: false, logiciels: false, formation: false } },
  { id: 2, nom: "Thomas Rey", poste: "Développeur", dateArrivee: "2025-05-27", etapes: { email: false, badge: false, pc: false, logiciels: false, formation: false } },
  { id: 3, nom: "Isabelle Koch", poste: "RH Manager", dateArrivee: "2025-06-02", etapes: { email: true, badge: true, pc: true, logiciels: true, formation: false } },
];

const initialParc = [
  { id: "PC-001", type: "Laptop", modele: "Dell Latitude 5540", utilisateur: "M. Dupont", etat: "Bon", os: "Win 11", annee: 2023 },
  { id: "PC-002", type: "Laptop", modele: "HP EliteBook 840", utilisateur: "J. Martin", etat: "À renouveler", os: "Win 10", annee: 2020 },
  { id: "PC-003", type: "Desktop", modele: "Lenovo ThinkCentre", utilisateur: "S. Bernard", etat: "Bon", os: "Win 11", annee: 2022 },
  { id: "PC-004", type: "Laptop", modele: "MacBook Pro M3", utilisateur: "L. Moreau", etat: "Bon", os: "macOS 14", annee: 2024 },
  { id: "PC-005", type: "Server", modele: "Dell PowerEdge R750", utilisateur: "Salle Serveur", etat: "Critique", os: "Server 2022", annee: 2021 },
  { id: "SWT-001", type: "Switch", modele: "Cisco Catalyst 2960", utilisateur: "Réseau", etat: "Bon", os: "IOS 15", annee: 2022 },
];

const docs = [
  { id: 1, titre: "Procédure onboarding collaborateur", categorie: "Onboarding", version: "v2.1", date: "2025-04", auteur: "IT", lus: 34 },
  { id: 2, titre: "Connexion VPN Cisco AnyConnect", categorie: "Réseau", version: "v1.3", date: "2025-03", auteur: "IT", lus: 89 },
  { id: 3, titre: "Réinitialisation mot de passe AD", categorie: "Accès", version: "v3.0", date: "2025-05", auteur: "IT", lus: 112 },
  { id: 4, titre: "Installation Office 365", categorie: "Logiciel", version: "v2.0", date: "2025-02", auteur: "IT", lus: 56 },
  { id: 5, titre: "Paramétrage imprimante réseau", categorie: "Matériel", version: "v1.1", date: "2025-01", auteur: "IT", lus: 43 },
];

const groupes = [
  { id: 1, nom: "Administrateurs IT", membres: 3, acces: ["AD", "Azure", "Switches", "Serveurs"], niveau: "Admin" },
  { id: 2, nom: "Direction", membres: 8, acces: ["SharePoint", "Teams", "CRM", "ERP"], niveau: "Élevé" },
  { id: 3, nom: "Commercial", membres: 24, acces: ["CRM", "Teams", "Email"], niveau: "Standard" },
  { id: 4, nom: "Comptabilité", membres: 12, acces: ["ERP", "Teams", "Email", "Sage"], niveau: "Standard" },
  { id: 5, nom: "Stagiaires", membres: 5, acces: ["Teams", "Email"], niveau: "Limité" },
];

const supervisionData = [
  { nom: "Serveur Principal", ip: "192.168.1.1", statut: "OK", cpu: 34, ram: 58, uptime: "99.9%", type: "server" },
  { nom: "Serveur Backup", ip: "192.168.1.2", statut: "OK", cpu: 12, ram: 31, uptime: "99.7%", type: "server" },
  { nom: "Firewall ASA", ip: "10.0.0.1", statut: "OK", cpu: 22, ram: 45, uptime: "100%", type: "firewall" },
  { nom: "Switch Core", ip: "192.168.0.1", statut: "Alerte", cpu: 67, ram: 72, uptime: "98.2%", type: "switch" },
  { nom: "NAS Stockage", ip: "192.168.1.10", statut: "Erreur", cpu: 89, ram: 91, uptime: "95.1%", type: "nas" },
];

const reseauEquipements = [
  { id: 1, nom: "Firewall ASA 5525", ip: "10.0.0.1", vlan: "Trunk", etat: "Actif", firmware: "9.16.4" },
  { id: 2, nom: "Switch Cisco Core", ip: "192.168.0.1", vlan: "VLAN 10,20,30", etat: "Alerte", firmware: "15.2" },
  { id: 3, nom: "Switch Accès Bur.", ip: "192.168.0.2", vlan: "VLAN 10,20", etat: "Actif", firmware: "15.2" },
  { id: 4, nom: "AP WiFi Cisco", ip: "192.168.0.10", vlan: "VLAN 30", etat: "Actif", firmware: "8.10.185" },
  { id: 5, nom: "Routeur SDWAN", ip: "10.0.0.2", vlan: "WAN", etat: "Actif", firmware: "17.6.1" },
];

function Badge({ children, color }) {
  const map = {
    haute: { bg: "#3B1519", text: "#F85149", border: "#6D2627" },
    critique: { bg: "#3B1519", text: "#F85149", border: "#6D2627" },
    erreur: { bg: "#3B1519", text: "#F85149", border: "#6D2627" },
    moyenne: { bg: "#2D2006", text: "#D29922", border: "#5A3E0A" },
    alerte: { bg: "#2D2006", text: "#D29922", border: "#5A3E0A" },
    "à renouveler": { bg: "#2D2006", text: "#D29922", border: "#5A3E0A" },
    basse: { bg: "#0D2A16", text: "#3FB950", border: "#1A5C2E" },
    ok: { bg: "#0D2A16", text: "#3FB950", border: "#1A5C2E" },
    résolu: { bg: "#0D2A16", text: "#3FB950", border: "#1A5C2E" },
    actif: { bg: "#0D2A16", text: "#3FB950", border: "#1A5C2E" },
    ouvert: { bg: "#0D1F3A", text: "#58A6FF", border: "#1A3A6A" },
    "en cours": { bg: "#1E1240", text: "#BC8CFF", border: "#3D2780" },
    admin: { bg: "#3B1519", text: "#F85149", border: "#6D2627" },
    élevé: { bg: "#2D2006", text: "#D29922", border: "#5A3E0A" },
    standard: { bg: "#0D1F3A", text: "#58A6FF", border: "#1A3A6A" },
    limité: { bg: "#1C2333", text: "#8B949E", border: "#30363D" },
    bon: { bg: "#0D2A16", text: "#3FB950", border: "#1A5C2E" },
  };
  const key = (children || "").toLowerCase();
  const style = map[key] || { bg: "#1C2333", text: "#8B949E", border: "#30363D" };
  return (
    <span style={{ background: style.bg, color: style.text, border: `1px solid ${style.border}`, borderRadius: 6, padding: "2px 10px", fontSize: 12, fontWeight: 500, whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

function ProgressBar({ value, color = COLORS.accentGreen, max = 100 }) {
  const pct = Math.min(value / max * 100, 100);
  const clr = value > 80 ? COLORS.accentRed : value > 60 ? COLORS.accentAmber : color;
  return (
    <div style={{ background: COLORS.border, borderRadius: 4, height: 6, overflow: "hidden", width: "100%" }}>
      <div style={{ width: `${pct}%`, background: clr, height: "100%", borderRadius: 4, transition: "width .5s ease" }} />
    </div>
  );
}

function StatCard({ label, value, sub, color = COLORS.accent }) {
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "16px 20px", flex: 1, minWidth: 120 }}>
      <p style={{ margin: 0, fontSize: 13, color: COLORS.textMuted, fontFamily: "monospace", letterSpacing: 1 }}>{label}</p>
      <p style={{ margin: "6px 0 2px", fontSize: 28, fontWeight: 700, color, fontFamily: "monospace" }}>{value}</p>
      {sub && <p style={{ margin: 0, fontSize: 12, color: COLORS.textDim }}>{sub}</p>}
    </div>
  );
}

function DashboardModule({ onNav }) {
  const alertCount = supervisionData.filter(s => s.statut !== "OK").length;
  const openTickets = initialTickets.filter(t => t.statut !== "Résolu").length;
  const highPrio = initialTickets.filter(t => t.priorite === "haute").length;
  const onboardingPending = initialOnboarding.filter(o => !o.etapes.formation).length;
  const renewNeeded = initialParc.filter(p => p.etat === "À renouveler" || p.etat === "Critique").length;

  const cards = [
    { label: "TICKETS OUVERTS", value: openTickets, sub: `${highPrio} priorité haute`, color: COLORS.accentRed, nav: "tickets" },
    { label: "ALERTES SUPERVISION", value: alertCount, sub: "équipements en alerte", color: COLORS.accentAmber, nav: "supervision" },
    { label: "ONBOARDINGS EN COURS", value: onboardingPending, sub: "collaborateurs à intégrer", color: COLORS.accentPurple, nav: "onboarding" },
    { label: "MATÉRIEL À RENOUVELER", value: renewNeeded, sub: "équipements critiques", color: COLORS.accentTeal, nav: "parc" },
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 14, marginBottom: 28 }}>
        {cards.map(c => (
          <div key={c.label} onClick={() => onNav(c.nav)} style={{ cursor: "pointer", background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "16px 20px", transition: "border-color .2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = c.color}
            onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.border}>
            <p style={{ margin: 0, fontSize: 11, color: COLORS.textMuted, fontFamily: "monospace", letterSpacing: 1 }}>{c.label}</p>
            <p style={{ margin: "6px 0 2px", fontSize: 30, fontWeight: 700, color: c.color, fontFamily: "monospace" }}>{c.value}</p>
            <p style={{ margin: 0, fontSize: 12, color: COLORS.textDim }}>{c.sub}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 18 }}>
          <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 600, color: COLORS.textMuted, letterSpacing: 1, fontFamily: "monospace" }}>TICKETS RÉCENTS</p>
          {initialTickets.slice(0, 4).map(t => (
            <div key={t.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <div>
                <span style={{ fontSize: 12, color: COLORS.accent, fontFamily: "monospace" }}>{t.id}</span>
                <span style={{ fontSize: 13, color: COLORS.text, marginLeft: 10 }}>{t.titre}</span>
              </div>
              <Badge>{t.priorite}</Badge>
            </div>
          ))}
        </div>
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 18 }}>
          <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 600, color: COLORS.textMuted, letterSpacing: 1, fontFamily: "monospace" }}>ÉTAT SUPERVISION</p>
          {supervisionData.map(s => (
            <div key={s.nom} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <span style={{ fontSize: 13, color: COLORS.text }}>{s.nom}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 80 }}><ProgressBar value={s.cpu} /></div>
                <Badge>{s.statut}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TicketsModule() {
  const [tickets, setTickets] = useState(initialTickets);
  const [filter, setFilter] = useState("Tous");
  const [showForm, setShowForm] = useState(false);
  const [newTicket, setNewTicket] = useState({ titre: "", demandeur: "", priorite: "moyenne", categorie: "Matériel" });

  const filtres = ["Tous", "Ouvert", "En cours", "Résolu"];
  const filtered = filter === "Tous" ? tickets : tickets.filter(t => t.statut === filter);

  const addTicket = () => {
    if (!newTicket.titre || !newTicket.demandeur) return;
    const id = `TK-00${tickets.length + 1}`;
    setTickets([{ ...newTicket, id, statut: "Ouvert", date: new Date().toISOString().slice(0, 10) }, ...tickets]);
    setNewTicket({ titre: "", demandeur: "", priorite: "moyenne", categorie: "Matériel" });
    setShowForm(false);
  };

  const nextStatut = (s) => {
    const map = { "Ouvert": "En cours", "En cours": "Résolu", "Résolu": "Ouvert" };
    return map[s];
  };

  const advance = (id) => {
    setTickets(tickets.map(t => t.id === id ? { ...t, statut: nextStatut(t.statut) } : t));
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {filtres.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 16px", borderRadius: 6, border: `1px solid ${filter === f ? COLORS.accent : COLORS.border}`, background: filter === f ? "#0D1F3A" : "transparent", color: filter === f ? COLORS.accent : COLORS.textMuted, cursor: "pointer", fontSize: 13 }}>{f}</button>
          ))}
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ padding: "8px 18px", borderRadius: 6, border: `1px solid ${COLORS.accent}`, background: "#0D1F3A", color: COLORS.accent, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>+ Nouveau ticket</button>
      </div>

      {showForm && (
        <div style={{ background: COLORS.card, border: `1px solid ${COLORS.accent}`, borderRadius: 10, padding: 20, marginBottom: 20 }}>
          <p style={{ margin: "0 0 16px", fontWeight: 600, color: COLORS.accent, fontFamily: "monospace", letterSpacing: 1 }}>NOUVEAU TICKET</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <input placeholder="Titre du ticket" value={newTicket.titre} onChange={e => setNewTicket({ ...newTicket, titre: e.target.value })}
              style={{ padding: "8px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`, background: COLORS.surface, color: COLORS.text, fontSize: 13 }} />
            <input placeholder="Demandeur" value={newTicket.demandeur} onChange={e => setNewTicket({ ...newTicket, demandeur: e.target.value })}
              style={{ padding: "8px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`, background: COLORS.surface, color: COLORS.text, fontSize: 13 }} />
            <select value={newTicket.priorite} onChange={e => setNewTicket({ ...newTicket, priorite: e.target.value })}
              style={{ padding: "8px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`, background: COLORS.surface, color: COLORS.text, fontSize: 13 }}>
              <option>haute</option><option>moyenne</option><option>basse</option>
            </select>
            <select value={newTicket.categorie} onChange={e => setNewTicket({ ...newTicket, categorie: e.target.value })}
              style={{ padding: "8px 12px", borderRadius: 6, border: `1px solid ${COLORS.border}`, background: COLORS.surface, color: COLORS.text, fontSize: 13 }}>
              <option>Matériel</option><option>Logiciel</option><option>Réseau</option><option>Accès</option>
            </select>
          </div>
          <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
            <button onClick={addTicket} style={{ padding: "8px 20px", borderRadius: 6, border: "none", background: COLORS.accent, color: "#000", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Créer</button>
            <button onClick={() => setShowForm(false)} style={{ padding: "8px 20px", borderRadius: 6, border: `1px solid ${COLORS.border}`, background: "transparent", color: COLORS.textMuted, cursor: "pointer", fontSize: 13 }}>Annuler</button>
          </div>
        </div>
      )}

      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              {["ID", "Titre", "Demandeur", "Catégorie", "Priorité", "Statut", "Date", "Action"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontFamily: "monospace", letterSpacing: 1, color: COLORS.textMuted, fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={t.id} style={{ borderBottom: `1px solid ${COLORS.border}`, background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,.02)" }}>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.accent, fontFamily: "monospace" }}>{t.id}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.text }}>{t.titre}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.textMuted }}>{t.demandeur}</td>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.textMuted }}>{t.categorie}</td>
                <td style={{ padding: "12px 16px" }}><Badge>{t.priorite}</Badge></td>
                <td style={{ padding: "12px 16px" }}><Badge>{t.statut}</Badge></td>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.textDim, fontFamily: "monospace" }}>{t.date}</td>
                <td style={{ padding: "12px 16px" }}>
                  <button onClick={() => advance(t.id)} style={{ padding: "4px 12px", borderRadius: 5, border: `1px solid ${COLORS.border}`, background: "transparent", color: COLORS.textMuted, cursor: "pointer", fontSize: 12 }}>→ {nextStatut(t.statut)}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OnboardingModule() {
  const [items, setItems] = useState(initialOnboarding);
  const etapesLabels = { email: "Email / AD", badge: "Badge & Accès physique", pc: "Poste de travail", logiciels: "Logiciels métier", formation: "Formation IT" };

  const toggle = (id, etape) => {
    setItems(items.map(item => item.id === id ? { ...item, etapes: { ...item.etapes, [etape]: !item.etapes[etape] } } : item));
  };

  const progress = (etapes) => {
    const done = Object.values(etapes).filter(Boolean).length;
    return Math.round(done / Object.keys(etapes).length * 100);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
        <StatCard label="TOTAL" value={items.length} sub="collaborateurs" color={COLORS.accent} />
        <StatCard label="EN COURS" value={items.filter(i => progress(i.etapes) > 0 && progress(i.etapes) < 100).length} sub="intégrations actives" color={COLORS.accentAmber} />
        <StatCard label="TERMINÉS" value={items.filter(i => progress(i.etapes) === 100).length} sub="onboardings complets" color={COLORS.accentGreen} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {items.map(item => {
          const pct = progress(item.etapes);
          return (
            <div key={item.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div>
                  <p style={{ margin: 0, fontSize: 15, fontWeight: 600, color: COLORS.text }}>{item.nom}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 13, color: COLORS.textMuted }}>{item.poste}</p>
                  <p style={{ margin: "4px 0 0", fontSize: 12, color: COLORS.textDim, fontFamily: "monospace" }}>Arrivée : {item.dateArrivee}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: pct === 100 ? COLORS.accentGreen : pct > 0 ? COLORS.accentAmber : COLORS.textMuted, fontFamily: "monospace" }}>{pct}%</p>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: COLORS.textDim }}>complété</p>
                </div>
              </div>
              <div style={{ marginBottom: 10 }}><ProgressBar value={pct} color={COLORS.accentPurple} /></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
                {Object.entries(etapesLabels).map(([key, label]) => (
                  <button key={key} onClick={() => toggle(item.id, key)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 6, border: `1px solid ${item.etapes[key] ? COLORS.accentGreen : COLORS.border}`, background: item.etapes[key] ? "#0D2A16" : "transparent", cursor: "pointer", color: item.etapes[key] ? COLORS.accentGreen : COLORS.textMuted, fontSize: 13, transition: "all .2s" }}>
                    <span>{item.etapes[key] ? "✓" : "○"}</span> {label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ParcModule() {
  const [search, setSearch] = useState("");
  const filtered = initialParc.filter(p => p.id.toLowerCase().includes(search.toLowerCase()) || p.modele.toLowerCase().includes(search.toLowerCase()) || p.utilisateur.toLowerCase().includes(search.toLowerCase()));
  const renewal = initialParc.filter(p => p.annee <= 2021).length;

  return (
    <div>
      <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
        <StatCard label="ÉQUIPEMENTS" value={initialParc.length} sub="au total" color={COLORS.accent} />
        <StatCard label="À RENOUVELER" value={renewal} sub="antérieurs à 2022" color={COLORS.accentRed} />
        <StatCard label="WIN 11" value={initialParc.filter(p => p.os === "Win 11").length} sub="postes à jour" color={COLORS.accentGreen} />
      </div>
      <div style={{ marginBottom: 14 }}>
        <input placeholder="Rechercher par ID, modèle ou utilisateur..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ width: "100%", padding: "10px 16px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: COLORS.surface, color: COLORS.text, fontSize: 14, boxSizing: "border-box" }} />
      </div>
      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              {["ID", "Type", "Modèle", "Utilisateur", "OS", "Année", "État"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontFamily: "monospace", color: COLORS.textMuted, fontWeight: 600, letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} style={{ borderBottom: `1px solid ${COLORS.border}`, background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,.02)" }}>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.accent, fontFamily: "monospace" }}>{p.id}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.textMuted }}>{p.type}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.text }}>{p.modele}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.textMuted }}>{p.utilisateur}</td>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.textMuted, fontFamily: "monospace" }}>{p.os}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: p.annee <= 2021 ? COLORS.accentRed : COLORS.textMuted, fontFamily: "monospace" }}>{p.annee}</td>
                <td style={{ padding: "12px 16px" }}><Badge>{p.etat}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DocsModule() {
  const categories = ["Tous", ...new Set(docs.map(d => d.categorie))];
  const [cat, setCat] = useState("Tous");
  const filtered = cat === "Tous" ? docs : docs.filter(d => d.categorie === cat);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {categories.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ padding: "6px 16px", borderRadius: 6, border: `1px solid ${cat === c ? COLORS.accentPurple : COLORS.border}`, background: cat === c ? "#1E1240" : "transparent", color: cat === c ? COLORS.accentPurple : COLORS.textMuted, cursor: "pointer", fontSize: 13 }}>{c}</button>
        ))}
        <button style={{ padding: "6px 16px", borderRadius: 6, border: `1px solid ${COLORS.accent}`, background: "#0D1F3A", color: COLORS.accent, cursor: "pointer", fontSize: 13, marginLeft: "auto", fontWeight: 600 }}>+ Nouveau document</button>
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {filtered.map(doc => (
          <div key={doc.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 18, display: "flex", justifyContent: "space-between", alignItems: "center" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = COLORS.accentPurple}
            onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.border}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: "#1E1240", border: `1px solid #3D2780`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📄</div>
              <div>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: COLORS.text }}>{doc.titre}</p>
                <p style={{ margin: "4px 0 0", fontSize: 12, color: COLORS.textMuted }}>{doc.categorie} · {doc.version} · Mis à jour {doc.date}</p>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 12, color: COLORS.textDim, fontFamily: "monospace" }}>{doc.lus} lectures</span>
              <button style={{ padding: "6px 16px", borderRadius: 6, border: `1px solid ${COLORS.border}`, background: "transparent", color: COLORS.textMuted, cursor: "pointer", fontSize: 13 }}>Ouvrir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AccessModule() {
  return (
    <div>
      <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
        <StatCard label="GROUPES" value={groupes.length} sub="groupes AD" color={COLORS.accent} />
        <StatCard label="UTILISATEURS" value={groupes.reduce((a, g) => a + g.membres, 0)} sub="comptes actifs" color={COLORS.accentGreen} />
        <StatCard label="ADMINS" value={groupes.find(g => g.niveau === "Admin")?.membres} sub="droits admin" color={COLORS.accentRed} />
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {groupes.map(g => (
          <div key={g.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: COLORS.surface, border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>👥</div>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: COLORS.text }}>{g.nom}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: COLORS.textMuted }}>{g.membres} membre{g.membres > 1 ? "s" : ""}</p>
                </div>
              </div>
              <Badge>{g.niveau}</Badge>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {g.acces.map(a => (
                <span key={a} style={{ padding: "3px 10px", borderRadius: 5, background: "#0D1F3A", border: `1px solid #1A3A6A`, color: COLORS.accent, fontSize: 12, fontFamily: "monospace" }}>{a}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupervisionModule() {
  const [tick, setTick] = useState(0);
  const [liveData, setLiveData] = useState(supervisionData);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
      setLiveData(prev => prev.map(d => ({
        ...d,
        cpu: Math.max(5, Math.min(99, d.cpu + Math.floor((Math.random() - 0.5) * 8))),
        ram: Math.max(5, Math.min(99, d.ram + Math.floor((Math.random() - 0.5) * 4))),
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.accentGreen, display: "inline-block", animation: "pulse 2s infinite" }} />
        <span style={{ fontSize: 13, color: COLORS.textMuted, fontFamily: "monospace" }}>SUPERVISION EN TEMPS RÉEL — actualisation toutes les 3s</span>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }`}</style>
      <div style={{ display: "grid", gap: 14 }}>
        {liveData.map(s => (
          <div key={s.nom} style={{ background: COLORS.card, border: `1px solid ${s.statut === "OK" ? COLORS.border : s.statut === "Alerte" ? "#5A3E0A" : "#6D2627"}`, borderRadius: 10, padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 20 }}>{ s.type === "server" ? "🖥️" : s.type === "firewall" ? "🔥" : s.type === "switch" ? "🔀" : "💾" }</span>
                <div>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: COLORS.text }}>{s.nom}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 12, color: COLORS.textMuted, fontFamily: "monospace" }}>{s.ip}</p>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontSize: 12, color: COLORS.textDim, fontFamily: "monospace" }}>Uptime {s.uptime}</span>
                <Badge>{s.statut}</Badge>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: COLORS.textMuted }}>CPU</span>
                  <span style={{ fontSize: 12, fontFamily: "monospace", color: s.cpu > 80 ? COLORS.accentRed : COLORS.textMuted }}>{s.cpu}%</span>
                </div>
                <ProgressBar value={s.cpu} />
              </div>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: COLORS.textMuted }}>RAM</span>
                  <span style={{ fontSize: 12, fontFamily: "monospace", color: s.ram > 80 ? COLORS.accentRed : COLORS.textMuted }}>{s.ram}%</span>
                </div>
                <ProgressBar value={s.ram} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReseauModule() {
  return (
    <div>
      <div style={{ display: "flex", gap: 14, marginBottom: 20 }}>
        <StatCard label="ÉQUIPEMENTS" value={reseauEquipements.length} sub="actifs sur le réseau" color={COLORS.accent} />
        <StatCard label="ALERTES" value={reseauEquipements.filter(r => r.etat === "Alerte").length} sub="à vérifier" color={COLORS.accentAmber} />
        <StatCard label="VLAN" value={3} sub="segments réseau" color={COLORS.accentTeal} />
      </div>
      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 18, marginBottom: 14 }}>
        <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 600, color: COLORS.textMuted, letterSpacing: 1, fontFamily: "monospace" }}>TOPOLOGIE RÉSEAU SIMPLIFIÉE</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, overflowX: "auto", padding: "10px 0" }}>
          {[
            { label: "WAN / Internet", icon: "🌐", color: COLORS.accent },
            { label: "→", icon: null },
            { label: "Firewall ASA", icon: "🔥", color: COLORS.accentRed },
            { label: "→", icon: null },
            { label: "Switch Core", icon: "🔀", color: COLORS.accentAmber },
            { label: "→", icon: null },
            { label: "Switch Accès", icon: "🔀", color: COLORS.accentGreen },
            { label: "→", icon: null },
            { label: "Postes / AP", icon: "💻", color: COLORS.accentTeal },
          ].map((n, i) => n.icon === null ? (
            <span key={i} style={{ color: COLORS.textDim, fontSize: 18, margin: "0 6px" }}>——</span>
          ) : (
            <div key={i} style={{ textAlign: "center", minWidth: 80 }}>
              <div style={{ fontSize: 22 }}>{n.icon}</div>
              <div style={{ fontSize: 11, color: n.color, fontFamily: "monospace", marginTop: 4, maxWidth: 80, lineHeight: 1.3 }}>{n.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              {["Équipement", "IP", "VLAN", "Firmware", "État"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontFamily: "monospace", color: COLORS.textMuted, fontWeight: 600, letterSpacing: 1 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reseauEquipements.map((r, i) => (
              <tr key={r.id} style={{ borderBottom: `1px solid ${COLORS.border}`, background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,.02)" }}>
                <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.text, fontWeight: 500 }}>{r.nom}</td>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.accent, fontFamily: "monospace" }}>{r.ip}</td>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.textMuted, fontFamily: "monospace" }}>{r.vlan}</td>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.textDim, fontFamily: "monospace" }}>{r.firmware}</td>
                <td style={{ padding: "12px 16px" }}><Badge>{r.etat}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function App() {
  const [activeModule, setActiveModule] = useState("dashboard");

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard": return <DashboardModule onNav={setActiveModule} />;
      case "tickets": return <TicketsModule />;
      case "onboarding": return <OnboardingModule />;
      case "parc": return <ParcModule />;
      case "docs": return <DocsModule />;
      case "access": return <AccessModule />;
      case "supervision": return <SupervisionModule />;
      case "reseau": return <ReseauModule />;
      default: return null;
    }
  };

  const active = modules.find(m => m.id === activeModule);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`, padding: "24px 0", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 24px", borderBottom: `1px solid ${COLORS.border}` }}>
          <p style={{ margin: 0, fontSize: 11, fontFamily: "monospace", letterSpacing: 2, color: COLORS.textDim }}>OLVEA</p>
          <p style={{ margin: "4px 0 0", fontSize: 16, fontWeight: 700, color: COLORS.text }}>IT Manager</p>
        </div>
        <nav style={{ padding: "12px 0", flex: 1 }}>
          {modules.map(m => (
            <button key={m.id} onClick={() => setActiveModule(m.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", border: "none", background: activeModule === m.id ? `${COLORS.accent}15` : "transparent", color: activeModule === m.id ? COLORS.accent : COLORS.textMuted, cursor: "pointer", textAlign: "left", fontSize: 13, fontWeight: activeModule === m.id ? 600 : 400, borderLeft: activeModule === m.id ? `2px solid ${COLORS.accent}` : "2px solid transparent", transition: "all .15s" }}>
              <span style={{ fontSize: 14, fontFamily: "monospace" }}>{m.icon}</span>
              {m.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "16px 20px", borderTop: `1px solid ${COLORS.border}` }}>
          <p style={{ margin: 0, fontSize: 11, color: COLORS.textDim, fontFamily: "monospace" }}>Rattaché RSI</p>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: COLORS.textMuted }}>Administrateur IT</p>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
        <header style={{ padding: "20px 28px", borderBottom: `1px solid ${COLORS.border}`, background: COLORS.surface, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ margin: 0, fontSize: 11, fontFamily: "monospace", letterSpacing: 2, color: COLORS.textDim }}>MODULE</p>
            <h1 style={{ margin: "4px 0 0", fontSize: 20, fontWeight: 700, color: COLORS.text }}>{active?.label}</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 12, color: COLORS.textDim, fontFamily: "monospace" }}>{new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#0D1F3A", border: `1px solid ${COLORS.accent}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: COLORS.accent, fontWeight: 700 }}>IT</div>
          </div>
        </header>
        <main style={{ padding: 28, flex: 1 }}>
          {renderModule()}
        </main>
      </div>
    </div>
  );
}
