#!/usr/bin/env node
/* Sourcinno — batterie de mutants de tools/check.mjs (Pass 85). Aucune dependance, hors ligne :
 * `node tools/check.test.mjs` ; lance aussi par `node tools/check.mjs --all`.
 *
 * Une seule copie de l arbre dans le dossier temporaire du systeme (sans .git, .WIP, node_modules ni
 * tools/, sauf check.mjs, version.mjs, shell.mjs et shell/). Pour chaque mutant : une modification,
 * l outil de preparation s il en faut un (version.mjs apres une feuille CSS, shell.mjs apres le partiel
 * du footer), puis `node tools/check.mjs --tiers` (STRUCTURE + --tiers ; jamais --all : ni la batterie
 * ni le moteur gtm-blog ne sont relances). Attendu : sortie 1 ET une ligne d echec qui porte le motif DU
 * mutant (un mutant detecte pour une autre raison est une surprise). Puis chaque fichier texte de la
 * copie que le mutant ou l outil a reecrit reprend ses octets d origine. Temoin (copie intacte) vert
 * avant et apres tous les mutants ; trois faux positifs ecartes (commentaire JS, xmlns, lien sortant)
 * restent verts. La copie est supprimee a la fin, echec compris.
 * Sortie 0 : une ligne par mutant, derniere ligne « CHECK.TEST OK : <n> mutant(s) detecte(s), temoin vert ».
 * Sortie 1 : une ligne nommee par surprise, derniere ligne « CHECK.TEST ECHEC : … ».
 */
import { cpSync, mkdtempSync, rmSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTILS = new Set(["check.mjs", "version.mjs", "shell.mjs", "shell"]);
const SAUTES = new Set([".git", ".WIP", "node_modules"]);
const debut = Date.now();

const fin = "</main>";
const MUTANTS = [
  // --tiers : les neuf ecritures d un appel a un tiers que la Pass 84 ne lisait pas (PLAN § 85 Probes),
  // plus publications/blog.css (audit Pass 85, contact 1).
  { nom: "script en ligne fetch()", f: "index.html", de: fin, en: `<script>fetch("https://evil.example/p")</script>\n${fin}`, motif: /depuis evil\.example/ },
  { nom: "bloc <style> url()", f: "index.html", de: "</head>", en: "<style>body{background:url(https://evil.example/a.png)}</style>\n</head>", motif: /depuis evil\.example/ },
  { nom: "attribut style url()", f: "index.html", de: '<main id="main">', en: '<main id="main" style="background:url(https://evil.example/a.png)">', motif: /depuis evil\.example/ },
  { nom: "<video src>", f: "index.html", de: fin, en: `<video src="https://evil.example/a.mp4"></video>\n${fin}`, motif: /depuis evil\.example/ },
  { nom: "style.css @import", f: "assets/css/style.css", de: /^/, en: '@import url("https://evil.example/x.css");\n', prep: "version.mjs", motif: /depuis evil\.example/ },
  { nom: "style.css url()", f: "assets/css/style.css", de: /$/, en: "\n:root{--probe:url(https://evil.example/a.png)}\n", prep: "version.mjs", motif: /depuis evil\.example/ },
  { nom: "publications/blog.css url()", f: "publications/blog.css", de: /$/, en: "\n:root{--probe:url(https://evil.example/a.png)}\n", prep: "version.mjs", motif: /depuis evil\.example/ },
  { nom: "<img srcset>", f: "index.html", de: '<img class="hero__bg" ', en: '<img class="hero__bg" srcset="https://evil.example/a.png 1x" ', motif: /depuis evil\.example/ },
  { nom: "<picture><source srcset>", f: "index.html", de: fin, en: `<picture><source srcset="https://evil.example/a.webp"></picture>\n${fin}`, motif: /depuis evil\.example/ },
  { nom: "<form action>", f: "index.html", de: fin, en: `<form action="https://evil.example/c"></form>\n${fin}`, motif: /depuis evil\.example/ },
  // --tiers : trois contournements de plus (hote sosie de sourcinno.com, chargement differe data-src, URL sans schema).
  { nom: "hote sosie evilsourcinno.com", f: "index.html", de: fin, en: `<img src="https://evilsourcinno.com/a.png" alt="">\n${fin}`, motif: /depuis evilsourcinno\.com/ },
  { nom: "<img data-src> differe", f: "index.html", de: '<img class="hero__bg" ', en: '<img class="hero__bg" data-src="https://evil.example/a.png" ', motif: /depuis evil\.example/ },
  { nom: "url(//hote) sans schema", f: "index.html", de: "</head>", en: "<style>body{background:url(//evil.example/a.png)}</style>\n</head>", motif: /depuis evil\.example/ },
  // --tiers : la balise de mesure d audience et les promesses de la politique de confidentialite.
  { nom: "balise sans data-do-not-track", f: "tools/shell/footer.html", de: ' data-do-not-track="true"', en: "", prep: "shell.mjs", motif: /data-do-not-track/ },
  { nom: "balise data-domains change", f: "tools/shell/footer.html", de: 'data-domains="www.sourcinno.com"', en: 'data-domains="localhost"', prep: "shell.mjs", motif: /data-domains="www\.sourcinno\.com" attendu/ },
  { nom: "balise avec data-tag", f: "tools/shell/footer.html", de: ' data-do-not-track="true"', en: ' data-do-not-track="true" data-tag="p85"', prep: "shell.mjs", motif: /data-tag non prevu/ },
  { nom: "recorder.js dans le partiel", f: "tools/shell/footer.html", de: "</footer>", en: '  <script defer src="https://stats.sourcinno.com/recorder.js"></script>\n</footer>', prep: "shell.mjs", motif: /recorder\.js/ },
  { nom: "politique sans Do Not Track", f: "politique-confidentialite/index.html", de: /Do Not Track/g, en: "Ne pas suivre", motif: /« Do Not Track »/ },
  // STRUCTURE : quatre gardes deja vertes avant la Pass 85.
  { nom: "telephone personnel", f: "index.html", de: fin, en: `<p>06 12 34 56 78</p>\n${fin}`, motif: /06 12 34/ },
  { nom: "classe sans regle CSS", f: "index.html", de: fin, en: `<p class="classe-inconnue-p85">x</p>\n${fin}`, motif: /classe-inconnue-p85/ },
  { nom: "empreinte de version perimee", f: "index.html", de: /style\.css\?v=[0-9a-f]{8}/, en: "style.css?v=00000000", motif: /\?v=00000000/ },
  { nom: "lien vers une redirection", f: "index.html", de: fin, en: `<p><a href="/ai-business.html">x</a></p>\n${fin}`, motif: /redirection: \/ai-business\.html/ },
];
// Ecritures qui ne chargent rien : elles doivent rester vertes (faux positifs ecartes).
const TEMOINS = [
  { nom: "commentaire JS avec URL", f: "index.html", de: fin, en: `<script>// voir https://developer.mozilla.org/fr/\n</script>\n${fin}` },
  { nom: "svg xmlns", f: "index.html", de: fin, en: `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true"></svg>\n${fin}` },
  { nom: "lien sortant <a href>", f: "index.html", de: fin, en: `<p><a href="https://evil.example/">x</a></p>\n${fin}` },
];

const surprises = [];
const lignes = [];
const tmp = mkdtempSync(join(tmpdir(), "sourcinno-check-test-"));
try {
  cpSync(ROOT, tmp, {
    recursive: true,
    filter: (src) => {
      const parts = relative(ROOT, src).split(sep).filter(Boolean);
      if (parts.some((p) => SAUTES.has(p))) return false;
      return !(parts[0] === "tools" && parts.length > 1 && !OUTILS.has(parts[1]));
    },
  });
  // Octets d origine de chaque fichier texte qu un mutant ou un outil de preparation peut reecrire.
  const origine = new Map();
  const lire = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) lire(p); else if (/\.(?:html|css|js)$/.test(e.name)) origine.set(p, readFileSync(p));
  } };
  lire(tmp);
  const restaurer = () => { for (const [p, b] of origine) if (!readFileSync(p).equals(b)) writeFileSync(p, b); };
  const node = (outil, ...argv) => spawnSync(process.execPath, [join(tmp, "tools", outil), ...argv], { encoding: "utf8", timeout: 20_000 });
  const verifier = () => {
    const r = node("check.mjs", "--tiers");
    const echecs = ((r.stdout || "") + (r.stderr || "")).split("\n").filter((l) => l.startsWith("  - ")).map((l) => l.slice(4));
    return { status: r.status, echecs, raison: r.error ? r.error.message : "" };
  };
  const muter = (m) => {
    const p = join(tmp, m.f);
    const avant = readFileSync(p, "utf8");
    const apres = avant.replace(m.de, m.en);
    if (apres === avant) return `modification sans effet (ancre ${m.de} introuvable dans ${m.f})`;
    writeFileSync(p, apres);
    if (m.prep) {
      const r = node(m.prep);
      if (r.status !== 0) return `outil de preparation ${m.prep} en echec : ${((r.stderr || r.stdout || "").trim().split("\n")[0] || r.error?.message || "sans message").slice(0, 120)}`;
    }
    return "";
  };
  const temoin = (quand) => {
    const v = verifier();
    if (v.status !== 0) surprises.push(`temoin ${quand} : sortie ${v.status}${v.raison ? ` (${v.raison})` : ""} sur la copie intacte : ${(v.echecs[0] || "sans ligne d echec").slice(0, 120)}`);
  };

  temoin("avant");
  for (const m of MUTANTS) {
    const erreur = muter(m);
    if (erreur) surprises.push(`${m.nom} : ${erreur}`);
    else {
      const v = verifier();
      const sienne = v.echecs.find((l) => m.motif.test(l));
      if (v.status !== 1) surprises.push(`${m.nom} : NON DETECTE (sortie ${v.status}${v.raison ? `, ${v.raison}` : ""})`);
      else if (!sienne) surprises.push(`${m.nom} : detecte pour une AUTRE raison (aucune ligne ${m.motif}) : ${(v.echecs[0] || "sans ligne d echec").slice(0, 120)}`);
      else lignes.push(`DETECTE ${m.nom} : ${sienne.slice(0, 120)}`);
    }
    restaurer();
  }
  for (const t of TEMOINS) {
    const erreur = muter(t);
    if (erreur) surprises.push(`faux positif ${t.nom} : ${erreur}`);
    else {
      const v = verifier();
      if (v.status !== 0) surprises.push(`faux positif ${t.nom} : rouge (sortie ${v.status}) : ${(v.echecs[0] || v.raison || "sans ligne d echec").slice(0, 120)}`);
      else lignes.push(`VERT ${t.nom} (faux positif ecarte)`);
    }
    restaurer();
  }
  temoin("apres");
} catch (e) {
  surprises.push(`batterie interrompue : ${e.message}`);
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 3 });
}

for (const l of lignes) console.log(l);
const detectes = lignes.filter((l) => l.startsWith("DETECTE")).length;
if (surprises.length) {
  for (const s of surprises) console.error("SURPRISE " + s);
  console.error(`CHECK.TEST ECHEC : ${surprises.length} surprise(s) ; ${detectes} mutant(s) detecte(s) sur ${MUTANTS.length}`);
  process.exit(1);
}
console.log(`${MUTANTS.length} mutant(s), ${TEMOINS.length} faux positif(s) ecarte(s), temoin vert avant et apres, ${((Date.now() - debut) / 1000).toFixed(1)} s`);
console.log(`CHECK.TEST OK : ${detectes} mutant(s) detecte(s), temoin vert`);
