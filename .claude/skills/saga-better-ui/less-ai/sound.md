# skill-less-ai — sons d'interface

Le son est le retour d'action le plus fort, donc le plus vite pénible. Règles :

- **Coupé par défaut sur le web**, activable dans les réglages (et mémorisé). Une app mobile peut
  l'activer par défaut, avec un réglage pour le couper.
- **Jamais au chargement**, jamais sur un simple survol de liste ; seulement sur une action :
  clic d'un bouton principal, bascule, succès, erreur.
- Très court (30 à 120 ms), volume bas (0,2-0,4), même famille de sons dans tout le produit.
- Respecter `prefers-reduced-motion` comme signal de sobriété, et ne jamais jouer si l'onglet est
  caché (`document.visibilityState`).
- Un son ne porte jamais seul une information : l'écran la montre aussi.

## Click, hover, toggle — synthétisés (sans fichier)
```ts
let ctx: AudioContext | null = null;
export function tick(kind: "click" | "hover" | "toggle-on" | "toggle-off" = "click") {
  if (!soundOn() || document.visibilityState !== "visible") return;
  ctx ??= new AudioContext();
  const f = { click: 1800, hover: 2600, "toggle-on": 880, "toggle-off": 660 }[kind];
  const len = kind === "hover" ? 0.03 : 0.07, t = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = kind.startsWith("toggle") ? "sine" : "triangle";
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * 0.6, t + len);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(kind === "hover" ? 0.05 : 0.15, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
}
```
- **Hover** : seulement sur de grandes cibles isolées (cartes d'une landing), jamais en rafale.
- **Toggle** : deux notes différentes (activé plus aigu que désactivé).
- Avec des fichiers : `.mp3` / `.ogg` de moins de 5 Ko, préchargés après l'affichage de la page.
- Sur mobile, la vibration (`navigator.vibrate(10)`) est souvent un meilleur retour que le son.
