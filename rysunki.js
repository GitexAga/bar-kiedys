/* RYSUNKI ZASTĘPCZE
   Widać je tylko wtedy, gdy w folderze „zdjecia” nie ma jeszcze zdjęcia dania. */
function losowe(ziarno) { let s = ziarno; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
const KSZTALTY = {
  kolo: (r, k) => `<circle r="${r}" fill="${k}"/><circle r="${r * 0.62}" fill="#fff" opacity=".16"/>`,
  rzodkiew: (r) => `<circle r="${r}" fill="#d5315a"/><circle r="${r * 0.82}" fill="#fff4f4"/>`,
  listek: (r, k) => `<path d="M0 ${-r}C${r} ${-r * 0.4} ${r * 0.7} ${r * 0.7} 0 ${r}C${-r * 0.7} ${r * 0.7} ${-r} ${-r * 0.4} 0 ${-r}Z" fill="${k}"/><path d="M0 ${-r * 0.8}V${r * 0.8}" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/>`,
  pasek: (r, k) => `<rect x="${-r}" y="${-r * 0.16}" width="${r * 2}" height="${r * 0.32}" rx="${r * 0.16}" fill="${k}"/>`,
  kostka: (r, k) => `<rect x="${-r}" y="${-r * 0.8}" width="${r * 2}" height="${r * 1.6}" rx="${r * 0.25}" fill="${k}"/><rect x="${-r}" y="${-r * 0.8}" width="${r * 2}" height="${r * 0.5}" rx="${r * 0.25}" fill="#fff" opacity=".17"/>`,
  fasola: (r, k) => `<path d="M${-r} 0C${-r} ${-r} ${r} ${-r} ${r} 0C${r} ${r * 0.7} ${r * 0.35} ${r * 0.7} 0 ${r * 0.3}C${-r * 0.35} ${r * 0.7} ${-r} ${r * 0.7} ${-r} 0Z" fill="${k}"/>`,
  jajko: (r) => `<ellipse rx="${r}" ry="${r * 0.78}" fill="#fffdf6"/><circle r="${r * 0.42}" fill="#f5a81c"/><circle cx="${-r * 0.12}" cy="${-r * 0.12}" r="${r * 0.12}" fill="#fff" opacity=".7"/>`,
  jajkoTyl: (r) => `<ellipse rx="${r}" ry="${r * 0.78}" fill="#fffdf6"/><path d="M${-r * 0.75} ${-r * 0.1}C${-r * 0.6} ${-r * 0.8} ${r * 0.6} ${-r * 0.8} ${r * 0.75} 0C${r * 0.4} ${r * 0.5} ${r * 0.1} ${r * 0.1} ${-r * 0.2} ${r * 0.45}Z" fill="#f6e39c"/>`,
  kotlet: (r, k) => `<ellipse rx="${r}" ry="${r * 0.72}" fill="${k}"/><path d="M${-r * 0.6} ${-r * 0.2}q${r * 0.3} ${-r * 0.25} ${r * 0.6} 0t${r * 0.6} 0M${-r * 0.4} ${r * 0.25}q${r * 0.3} ${-r * 0.2} ${r * 0.7} 0" stroke="#3d1f0d" stroke-opacity=".45" stroke-width="4" fill="none"/>`,
  placek: (r, k) => `<path d="M${r} 0L${r * 0.86} ${r * 0.42}L${r * 0.6} ${r * 0.74}L${r * 0.18} ${r * 0.94}L${-r * 0.3} ${r * 0.92}L${-r * 0.74} ${r * 0.62}L${-r * 0.97} ${r * 0.12}L${-r * 0.84} ${-r * 0.46}L${-r * 0.42} ${-r * 0.9}L${r * 0.14} ${-r * 0.97}L${r * 0.66} ${-r * 0.72}Z" fill="#8a4b12" stroke-linejoin="round" stroke="#8a4b12" stroke-width="7"/><circle r="${r * 0.82}" fill="${k}"/>`,
  zapiekanka: (r, k) => `<rect x="${-r}" y="${-r * 0.24}" width="${r * 2}" height="${r * 0.48}" rx="${r * 0.22}" fill="#b8712b"/><rect x="${-r * 0.93}" y="${-r * 0.18}" width="${r * 1.86}" height="${r * 0.36}" rx="${r * 0.16}" fill="${k}"/>`,
  ryba: (r, k) => `<path d="M${-r} ${r * 0.05}C${-r * 0.8} ${-r * 0.5} ${r * 0.7} ${-r * 0.55} ${r} ${-r * 0.1}C${r * 0.9} ${r * 0.45} ${-r * 0.7} ${r * 0.5} ${-r} ${r * 0.05}Z" fill="${k}"/><path d="M${-r * 0.5} ${-r * 0.3}l${r * 0.15} ${r * 0.6}M0 ${-r * 0.36}l${r * 0.12} ${r * 0.7}M${r * 0.45} ${-r * 0.33}l${r * 0.1} ${r * 0.6}" stroke="#7c4a1d" stroke-opacity=".5" stroke-width="3"/>`,
  blok: (r, k) => `<rect x="${-r}" y="${-r * 0.62}" width="${r * 2}" height="${r * 1.24}" rx="6" fill="${k}"/>${[[-.6, -.2], [-.1, .2], [.45, -.25], [.65, .25], [-.45, .35], [.1, -.4]].map(([x, y], i) => `<rect x="${x * r - r * .14}" y="${y * r - r * .08}" width="${r * .3}" height="${r * .15}" rx="3" fill="${i % 3 === 1 ? "#8fae4a" : "#d9a35a"}" transform="rotate(${i * 25 - 40} ${x * r} ${y * r})"/>`).join("")}`,
  plama: (r, k) => `<path d="M${r} 0C${r * 1.1} ${r * 0.6} ${r * 0.4} ${r * 0.9} ${-r * 0.1} ${r * 0.85}C${-r * 0.8} ${r * 0.9} ${-r * 1.1} ${r * 0.3} ${-r * 0.9} ${-r * 0.2}C${-r * 0.8} ${-r} ${r * 0.1} ${-r * 0.9} ${r * 0.4} ${-r * 0.75}C${r * 0.8} ${-r * 0.6} ${r} ${-r * 0.4} ${r} 0Z" fill="${k}"/><path d="M${-r * 0.6} ${-r * 0.4}C${-r * 0.3} ${-r * 0.75} ${r * 0.2} ${-r * 0.65} ${r * 0.4} ${-r * 0.5}" stroke="#fff" stroke-opacity=".45" stroke-width="${Math.max(2, r * 0.07)}" fill="none" stroke-linecap="round"/>`
};
/* [kształt, kolor, ile, wielkość, promień rozrzutu, x, y] */
const RYSUNKI = {
  "pierogi-kiedys": [["ryba", "#f3e2b5", 6, 44, 74], ["kostka", "#c98b3d", 34, 6, 82]],
  "schabowy-kiedys": [["placek", "#c97a28", 1, 72, 0, -40, 8], ["plama", "#f3dc92", 1, 42, 0, 52, -50], ["kolo", "#a9cf86", 8, 17, 32, 60, 52]],
  "schabowy-dzis": [["placek", "#d6932f", 1, 78, 0, -34, 0], ["plama", "#fbf8ee", 1, 46, 0, 68, 22], ["kolo", "#8dbb62", 7, 13, 30, 68, 22], ["listek", "#4f9a3c", 12, 7, 40, 60, 18]],
  "zurek-kiedys": [["plama", "#cbb892", 1, 116, 0], ["kolo", "#c98a7a", 5, 18, 60, -22, 0], ["jajko", "", 1, 38, 0, 48, -20], ["listek", "#3d8b3a", 20, 5, 92]],
  "nalesniki-kiedys": [["zapiekanka", "#ecc573", 1, 104, 0, 0, -34], ["zapiekanka", "#ecc573", 1, 104, 0, 0, 30], ["kolo", "#fff", 60, 2, 86]],
  "bigos-kiedys": [["plama", "#a8602a", 1, 112, 0], ["pasek", "#d9a35a", 50, 17, 92], ["kostka", "#8f3f24", 16, 12, 80], ["fasola", "#33201c", 7, 13, 72]],
  "bigos-dzis": [["plama", "#7a4420", 1, 108, 0], ["pasek", "#e0b56a", 40, 19, 88], ["plama", "#8c5a2d", 12, 15, 78], ["fasola", "#33201c", 7, 13, 70], ["listek", "#4f8b45", 12, 7, 78]],
  "kompot-kiedys": [["kolo", "#dfe9e4", 1, 86, 0], ["kolo", "#a3163c", 1, 76, 0], ["kolo", "#6d0a22", 7, 15, 40]],
  "jajka-dzis": [["plama", "#9cc054", 1, 104, 0]],
  "mielony-dzis": [["plama", "#c9702c", 1, 104, 0]],
  "zapiekanka-dzis": [["plama", "#d8452a", 1, 104, 0]],
  "ryba-dzis": [["plama", "#e8734f", 1, 104, 0]],
  "fasolka-dzis": [["plama", "#c98b3d", 1, 104, 0]],
  "kogel-dzis": [["plama", "#8c2450", 1, 104, 0]],
  "pierogi-dzis": [["plama", "#f4efe2", 1, 104, 0]],
  "zurek-dzis": [["plama", "#d9a441", 1, 104, 0]],
  "nalesniki-dzis": [["plama", "#a8602a", 1, 104, 0]],
  "kompot-dzis": [["plama", "#a8703c", 1, 104, 0]],
  "blok-dzis": [["plama", "#5a3420", 1, 104, 0]],
  "leniwe-dzis": [["plama", "#f8eecb", 1, 104, 0]],
  "jajka-kiedys": [["listek", "#7fb548", 7, 46, 88], ["jajkoTyl", "", 5, 38, 62], ["kolo", "#7dab35", 22, 6, 100], ["rzodkiew", "", 7, 12, 98], ["pasek", "#2f7a34", 16, 7, 80]],
  "pomidorowa-kiedys": [["plama", "#e5622a", 1, 116, 0], ["kolo", "#fdf6e4", 46, 6, 68], ["listek", "#3d8b3a", 9, 9, 76]],
  "pomidorowa-dzis": [["plama", "#c9341d", 1, 116, 0], ["kolo", "#e5b663", 40, 6, 26], ["kolo", "#5f9f31", 15, 5, 82], ["listek", "#3f7f2f", 4, 12, 20]],
  "zapiekanka-kiedys": [["zapiekanka", "#f1c453", 1, 122, 0], ["kolo", "#7a5636", 20, 7, 74, 0, 0, .3], ["pasek", "#cf2a1a", 9, 22, 84, 0, 0, .16], ["pasek", "#3d8b3a", 14, 6, 82, 0, 0, .3]],
  "mielony-kiedys": [["kotlet", "#8d4c1f", 2, 48, 38, -36, -28], ["plama", "#a01643", 1, 45, 0, 54, 34], ["plama", "#f3dc92", 1, 43, 0, -36, 58], ["listek", "#3d8b3a", 9, 7, 24, -36, 58]],
  "placki-kiedys": [["placek", "#d6962f", 4, 49, 54], ["plama", "#fffdf6", 1, 30, 0], ["kolo", "#fff", 34, 2, 84]],
  "placki-dzis": [["placek", "#d6962f", 1, 98, 0], ["plama", "#fffdf6", 1, 46, 0], ["plama", "#ee7f5a", 5, 24, 40], ["listek", "#4f9a3c", 13, 8, 60], ["kolo", "#5f7434", 9, 5, 60]],
  "leniwe-kiedys": [["kostka", "#f7e9bd", 14, 22, 78], ["kolo", "#c98b3d", 80, 3.5, 84]],
  "ryba-kiedys": [["plama", "#e07427", 1, 100, 0], ["ryba", "#e2b066", 2, 60, 26], ["pasek", "#f08c2e", 48, 15, 86], ["pasek", "#f4ddb0", 16, 12, 80]],
  "fasolka-kiedys": [["plama", "#b8451f", 1, 114, 0], ["fasola", "#f3e2bd", 25, 15, 82], ["kolo", "#8f3326", 10, 14, 76], ["listek", "#5f7f3a", 12, 5, 80]],
  "kogel-kiedys": [["plama", "#f8dd7c", 1, 100, 0], ["plama", "#8a5630", 1, 48, 0, 26, 18], ["plama", "#fbe9a5", 1, 23, 0, 30, 14]],
  "blok-kiedys": [["blok", "#6b3f24", 1, 60, 0, -28, -44], ["blok", "#75472a", 1, 60, 0, 14, 4], ["blok", "#6b3f24", 1, 60, 0, 46, 54]]
};
function rysunek(id, wersja) {
  const klucz = `${id}-${wersja}`, los = losowe([...klucz].reduce((s, z) => s * 31 + z.charCodeAt(0), 7) % 99991 + 5), stary = wersja === "kiedys", u = klucz + Math.random().toString(36).slice(2, 6);
  const jedzenie = RYSUNKI[klucz].map(([ksz, kol, ile, r, rozrzut, ox = 0, oy = 0, plaski = 1]) => `<g filter="url(#c${u})">${Array.from({ length: ile }, (_, i) => {
    const a = i * 2.39996 + los() * .5, d = ile === 1 ? 0 : rozrzut * Math.sqrt((i + .5) / ile), obrot = ile === 1 ? (["blok", "zapiekanka", "ryba"].includes(ksz) ? 0 : 12) : los() * 360;
    return `<g transform="translate(${(ox + d * Math.cos(a)).toFixed(1)} ${(oy + d * Math.sin(a) * plaski).toFixed(1)}) rotate(${obrot.toFixed(0)}) scale(${(.88 + los() * .24).toFixed(2)})">${KSZTALTY[ksz](r, kol)}</g>`;
  }).join("")}</g>`).join("");
  const stol = `<linearGradient id="p${u}"><stop stop-color="#f7f3e8"/></linearGradient>`; // kremowe tło jak na grafikach dań
  const talerz = ["#fdfbf4", "#ece5d6", stary ? "#1f5a45" : "#c3281c"];
  return `<svg viewBox="-240 -170 480 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rysunek dania"><defs>${stol}<filter id="c${u}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="2" dy="4" stdDeviation="2.5" flood-color="#1c0f05" flood-opacity=".42"/></filter><radialGradient id="t${u}" cx=".4" cy=".35" r=".75"><stop offset=".55" stop-color="${talerz[0]}"/><stop offset="1" stop-color="${talerz[1]}"/></radialGradient></defs>
    <rect x="-240" y="-240" width="480" height="480" fill="url(#p${u})"/><ellipse cx="8" cy="14" rx="157" ry="155" fill="#000" opacity=".08"/><circle r="152" fill="url(#t${u})"/><circle r="145" fill="none" stroke="${talerz[2]}" stroke-width="5"/><circle r="119" fill="none" stroke="#000" stroke-opacity=".13" stroke-width="3"/>${jedzenie}</svg>`;
}
