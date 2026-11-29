const PROMOS = [
  {
    titre: "Chaussettes de Noël",
    detail: "Avec le prénom de votre enfant · jusqu'au 4 déc.",
    image: "chaussettes.webp",
    couleur: "#2f6b4a",
    texte: "Des chaussettes de Noël cousues par les bénévoles de l'APEP, avec le prénom de votre enfant si vous le souhaitez. Commandes jusqu'au 4 décembre.",
    action: "Commander une chaussette",
    bouton: "Commander",
    lien: "https://www.helloasso.com/associations/association-des-parents-d-eleves-du-plessis-belleville/boutiques/chaussettes-de-noel",
    fin: "2026-12-04",
  },
  {
    titre: "Bourse aux jouets",
    detail: "Samedi 5 déc. · 9h-16h · entrée\u00a0libre",
    image: "bourse.webp",
    couleur: "#b8553a",
    texte: "Bourse aux jouets le samedi 5 décembre, de 9h à 16h, salle Suzanne Lelay. Entrée libre, buvette sur place : des idées cadeaux avant Noël.",
    action: "Voir la bourse aux jouets",
    bouton: "En savoir plus",
    lien: "https://www.helloasso.com/associations/association-des-parents-d-eleves-du-plessis-belleville/evenements/bourse-aux-jouets-05-12-2026",
    fin: "2026-12-05",
  },
  {
    titre: "Chocolats de Noël",
    detail: "D'un chocolatier du Loiret · commande en ligne",
    image: "chocolats.webp",
    couleur: "#1d3f6e",
    texte: "Les chocolats de Noël d'un chocolatier du Loiret, à commander en ligne auprès de l'APEP.",
    action: "Commander des chocolats",
    bouton: "Commander",
    lien: "https://asso.initiatives.fr/q/AECGGH",
    debut: "2026-11-14",
    fin: "2027-01-04",
  },
];

export function promosActives(maintenant = new Date()) {
  const jour = maintenant.toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
  return PROMOS.filter(p => (!p.debut || p.debut <= jour) && jour <= p.fin).sort((a, b) => a.fin.localeCompare(b.fin));
}

export function lignePromo(el) {
  const p = promosActives()[0];
  if (!p) return;
  const a = Object.assign(document.createElement("a"), { href: p.lien, target: "_blank", rel: "noopener" });
  a.style.setProperty("--promo", p.couleur);
  const texte = document.createElement("span");
  texte.className = "promo-texte";
  for (const [cls, contenu] of [["promo-titre", p.titre], ["promo-detail", p.detail], ["promo-action", p.bouton]]) {
    texte.append(Object.assign(document.createElement("span"), { className: cls, textContent: contenu }));
  }
  const img = Object.assign(document.createElement("img"), { src: new URL(`../assets/promos/${p.image}`, import.meta.url).href, alt: "" });
  a.append(texte, img);
  el.replaceChildren(a);
  el.hidden = false;
}
