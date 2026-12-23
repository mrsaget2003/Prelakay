# skill-less-ai — effets de texte

Un effet de texte se joue **une fois**, sur **un** titre qui compte (hero, résultat, moment de
réussite). Jamais sur chaque titre de section, jamais en boucle, et le texte complet est dans le
DOM dès le départ (lecteurs d'écran, SEO). Sous `prefers-reduced-motion`, le texte s'affiche net.

## Blur-in text
Le texte passe du flou au net en montant légèrement.
```css
@keyframes blur-in { from { opacity: 0; filter: blur(8px); transform: translateY(4px) } }
.blur-in { animation: blur-in 600ms cubic-bezier(.2,.8,.2,1) both }
@media (prefers-reduced-motion: reduce) { .blur-in { animation: none } }
```

## Word-by-word reveal
Chaque mot entre avec un décalage (stagger) de 40-60 ms ; le titre reste lisible comme une phrase.
```tsx
function WordReveal({ text }: { text: string }) {
  return (
    <span aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="wr" style={{ animationDelay: `${i * 50}ms` }}>{w}&nbsp;</span>
      ))}
    </span>
  );
}
// .wr { display: inline-block; animation: blur-in 500ms cubic-bezier(.2,.8,.2,1) both }
```
Au-delà de 12 mots, décaler par ligne plutôt que par mot.

## Text scramble
Les lettres défilent au hasard puis se figent de gauche à droite. Pour un chiffre qui se calcule,
un code, un nom de marque technique ; pas pour une phrase.
```tsx
function useScramble(target: string, ms = 700) {
  const [t, setT] = useState(target);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";
    const start = performance.now(); let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms), fixed = Math.floor(p * target.length);
      setT(target.slice(0, fixed) + [...target.slice(fixed)].map((c) => (c === " " ? " " : chars[(Math.random() * chars.length) | 0])).join(""));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return t;
}
// <span aria-label={target}><span aria-hidden className="tnum">{useScramble(target)}</span></span>
```
Police à chasse fixe ou `tabular-nums`, sinon la largeur saute (layout shift).
