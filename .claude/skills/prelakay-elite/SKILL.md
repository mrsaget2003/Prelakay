---
name: prelakay-elite
description: Design system + UI patterns for Prelakay. Load before any UI work on the PWA (app acheteur), dashboard vendeur, dashboard admin, or landing page. Covers motion, typography, micro-interactions, layout, onboarding, search, and art direction — split into Section A (Dashboard) and Section B (App + Landing).
sources: [chat]
aliases: [prelakay-design, prelakay-skill, ui-prelakay]
---

# Prelakay UI Skill
**Version 1.0 · 22 novembre 2026 · Grandou Agency**

> **Règle d'usage pour Claude Code :** charger ce skill AVANT tout travail d'interface. Ne jamais inventer de couleurs, de polices ou de composants hors de ce document. En cas de conflit avec un autre fichier, ce skill prévaut sur les patterns et comportements ; `design-prelakay.md v1.1` prévaut sur les tokens de couleur exacts.

---

## Mises à jour qui priment sur ce document (20 déc. 2026)

Ce skill date du 22 nov. 2026 ; les décisions de Marc prises depuis le remplacent là où elles diffèrent (`CLAUDE.md` › Décisions récentes, puis `prelakay-ui`) :

- **Marque** : « Prelakay », toujours sans accent (code, docs, skills).
- **Toasts** : Sonner derrière `useToast()` (`components/ui/Toast.tsx`, toast « île dynamique » `PkToast`) — **la section « Toast (sileo) » plus bas est obsolète**. Moins de toasts : aucun quand le résultat se voit. Décision de prix de la console : `toast.undoable` (10 s pour annuler).
- **Formes** : squircle partout (`corner-shape: squircle` après chaque `border-radius`) ; restent ronds les compteurs, avatars et barres.
- **Espacement** : une seule échelle 8 · 16 · 24 px ; 8 dans un groupe, 24 entre groupes ; boutons de 48 px, 8 px entre eux ; grille de bureau 12 colonnes de 82 px, gouttières 24 px (`prelakay-ui` § 9).
- **Typographie** : les dix réglages de `prelakay-ui` § 8 (largeur du gras réservée, `text-box` trim, souligné décalé, `clamp()`, petites capitales, guillemets « », troncature au milieu des noms de fichier, césure, `line-clamp`).
- **Icônes** : Tabler Icons en duotone (contour + version pleine en lagon transparent), bascule par `lib/icons/registry.ts` (`prelakay-ui` § 10) ; illustrations 3D = pack 3dicons « dynamic color » via `ic3()`.
- **Dashboards** : chaque page répond à un des quatre critères — rentabilité, canaux d'acquisition, objectifs, focus ; une grande carte qui dit peu reçoit un petit graphique utile (`prelakay-ui` § 11) ; tuile capitale en mesh lagon (3 déc.).
- **« À venir »** : bouton incliquable, sans mention ni toast (19 déc.).
- **Choisir un composant** : proposer à Marc `[composant] · [construction] · [adaptation]` avant de construire (`prelakay-ui` § 12) ; catalogues dans `prelakay-landing/references/`.
- **Mode sombre** : retiré (12 nov.) — ignorer toute règle de ce document qui en parle.

---

## Tokens fondamentaux (toujours actifs)

```css
:root {
  /* Couleurs */
  --white:        #fffaf7;
  --black:        #0b0c10;
  --lagon-100:    #dbf8fb;
  --lagon-300:    #80e6f0;
  --lagon-500:    #0e6b74;   /* accent principal */
  --lagon-700:    #0a4c52;
  --lagon-900:    #052a2e;
  --n-50:         #f7f8f8;
  --n-200:        #d8dada;
  --n-500:        #898f90;
  --n-700:        #575b5c;
  --n-900:        #141515;
  --success:      #1c832c;
  --error:        #c62a2a;
  --warning:      #825f1c;

  /* Typographie */
  --font-heading: 'Fraunces', Georgia, serif;
  --font-body:    'Onest', system-ui, sans-serif;
  --font-mark:    'Surgena', sans-serif;   /* wordmark uniquement */

  /* Rayons */
  --r-sm: 10px;
  --r-lg: 20px;

  /* Ombre */
  --shadow-card: 0 4px 12px rgba(11,12,16,.08);

  /* Timing */
  --t-instant: 80ms;
  --t-fast:   150ms;
  --t-normal: 200ms;
  --t-slow:   300ms;
  --ease-out: cubic-bezier(.4,0,.2,1);
  --ease-in:  cubic-bezier(.4,0,1,1);

  /* Focus */
  --focus-ring: 0 0 0 2px var(--white), 0 0 0 4px var(--lagon-500);
}

/* Reduced motion — toujours présent */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

# SECTION A — Dashboard vendeur + admin

## A.1 · Layout VS Code

La structure de référence pour les deux dashboards (vendeur et admin).

```
┌─────────────────────────────────────────────────────┐
│  TOPBAR (48px, sticky)                               │
├──────────┬──────────────────────────────────────────┤
│ SIDEBAR  │  MAIN (flex-col, overflow-y: auto)        │
│ 240px    │  ┌──────────────────────────────────┐    │
│ → 56px   │  │  PAGE HEADER (40px)              │    │
│ collapsed│  ├──────────────────────────────────┤    │
│          │  │  CONTENT                         │    │
│          │  └──────────────────────────────────┘    │
├──────────┴──────────────────────────────────────────┤
│  STATUSBAR (32px, optionnel, admin uniquement)       │
└─────────────────────────────────────────────────────┘
```

**Variables layout :**
```css
:root {
  --sidebar-w:    240px;
  --sidebar-coll: 56px;
  --topbar-h:     48px;
  --row-h:        40px;    /* hauteur standard d'une ligne de tableau */
  --section-gap:  24px;
  --card-pad:     20px;
  --content-max:  1200px;
}
```

**Sidebar :**
```css
.sidebar {
  width: var(--sidebar-w);
  transition: width var(--t-normal) var(--ease-out);
  overflow: hidden;
}
.sidebar.collapsed { width: var(--sidebar-coll); }
.sidebar .label { opacity: 1; transition: opacity var(--t-fast); }
.sidebar.collapsed .label { opacity: 0; pointer-events: none; }
```

Toggle : `⌘B` / `Ctrl+B`. État persisté : `localStorage.setItem('sidebar_collapsed', '1')`. Sur mobile (< 768px) : drawer `vaul` depuis la gauche, barre d'onglets basse Accueil · Commandes · Produits · Plus.

**Panneaux redimensionnables (admin) :**
```bash
npm install react-resizable-panels
```
Sidebar | Contenu | Panneau de détail. Le panneau de détail s'ouvre à droite sans navigation.

---

## A.2 · Animations Apple style

L'animation Apple : elle répond, elle ne décore pas. Chaque mouvement a une cause ; rien ne tourne en boucle.

**Principe :**
- Entrée : `opacity 0→1` + `translateY(6px→0)`, `150ms ease-out`
- Sortie : `opacity 1→0` + `translateY(0→4px)`, `120ms ease-in` (20% plus courte)
- Press : `scale(0.96)`, `80ms ease-out` → retour `200ms ease-out`

**Tokens de mouvement (ajouter à `:root`) :**
```css
--spring-enter: cubic-bezier(.34,1.56,.64,1);  /* petit rebond à l'entrée */
--spring-exit:  cubic-bezier(.4,0,1,1);
```

**Hook `useReducedMotion` (obligatoire sur tout composant animé) :**
```typescript
// lib/hooks/useReducedMotion.ts
import { useEffect, useState } from 'react'
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}
```

**Composant `AnimateIn` — entrée universelle :**
```typescript
// components/ui/AnimateIn.tsx
'use client'
import { motion } from 'motion/react'
import { useReducedMotion } from '@/lib/hooks/useReducedMotion'

export function AnimateIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <>{children}</>
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
```

**View Transition API pour les navigations :**
```typescript
// lib/navigate.ts — wrapper de navigation avec transition
import { useRouter } from '@/lib/i18n/navigation'
export function useAnimatedRouter() {
  const router = useRouter()
  return {
    push(href: string) {
      if (!document.startViewTransition) { router.push(href); return }
      document.startViewTransition(() => { router.push(href) })
    }
  }
}
```

```css
/* app/globals.css */
::view-transition-old(root) { animation: 150ms ease-in fade-out; }
::view-transition-new(root) { animation: 150ms ease-out fade-in; }
@keyframes fade-out { to { opacity: 0; transform: translateY(4px); } }
@keyframes fade-in  { from { opacity: 0; transform: translateY(4px); } }
```

**Règles absolues :**
- `animation-play-state: paused` sur tout ce qui tourne au chargement de page — exception unique : skeleton shimmer
- Jamais de `animation: spin` sur un icône informatif
- Spinner de chargement : uniquement sur actions async, jamais sur la page entière

---

## A.3 · Onboarding Duolingo-style (KYC vendeur)

**Principe Duolingo :** une décision par écran, récompense visible à la fin, skip possible.

**Structure des étapes :**
```
Étape 1/5 — Vos informations personnelles
Étape 2/5 — Votre identité (NIF · NINU)
Étape 3/5 — Pièces justificatives
Étape 4/5 — Votre boutique (nom · type · ville)
Étape 5/5 — Validation envoyée ✓ + Coins de bienvenue
```

**Composant `OnboardingProgress` :**
```typescript
// components/proto/onboarding-progress.tsx
export function OnboardingProgress({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100)
  return (
    <div role="progressbar" aria-valuenow={step} aria-valuemax={total}
         aria-label={`Étape ${step} sur ${total}`}
         style={{ display: 'grid', gridTemplateColumns: `${pct}fr ${100 - pct}fr`,
                  height: 4, borderRadius: 2, overflow: 'hidden',
                  background: 'var(--n-200)' }}>
      <div style={{ background: 'var(--lagon-500)',
                    transition: 'flex var(--t-slow) var(--ease-out)' }} />
    </div>
  )
}
```

**Layout d'une étape :**
```
┌── progress bar ────────────────────────────────── [×] ┐
│                                                        │
│  [illustration Storyset Bro — 120px centrée]           │
│                                                        │
│  Votre identité fiscale                                │
│  Renseignez votre NIF et votre NINU pour               │
│  que nous puissions vérifier votre dossier.            │
│                                                        │
│  [NIF                              ]                   │
│  [NINU                             ]                   │
│                                                        │
│  [                   Continuer →  ]  ← pleine largeur  │
│         Enregistrer et finir plus tard                 │
└────────────────────────────────────────────────────────┘
```

**Règles UI onboarding :**
- Bouton "Continuer" : pleine largeur, exception à la règle bouton Prelakay (formulaire)
- Label inline sur chaque champ, pas de placeholder seul
- Validation inline à la perte de focus, pas au submit global
- Transition entre étapes : `translateX(100%→0)` sur l'entrée, `(0→-100%)` sur la sortie
- Écran final : animation de Coins qui tombent (3 coins 3D, `public/illustrations/coins_3D/`)

**Animation de transition d'étape :**
```typescript
// La direction change selon next/prev
const variants = {
  enter: (d: 1|-1) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:   (d: 1|-1) => ({ x: d < 0 ? '100%' : '-100%', opacity: 0 }),
}
```

---

## A.4 · Dashboard admin style Linear

**Ce qu'on prend de Linear :**
- Densité : 40px par ligne de tableau, padding 0 16px
- Statuts : pastilles 8px, pas de badges larges
- Actions contextuelles : apparaissent au hover sur une ligne, `opacity: 0 → 1`
- Command Palette `cmd+K` globale
- Keyboard navigation : `j/k` pour naviguer, `e` éditer, `esc` fermer

**Command Palette :**
```bash
npm install cmdk
```
```typescript
// components/proto/command-palette.tsx
'use client'
import { Command } from 'cmdk'
import { useEffect, useState } from 'react'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen(o => !o) }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])
  return (
    <Command.Dialog open={open} onOpenChange={setOpen}
      style={{ position:'fixed', top:'20%', left:'50%', transform:'translateX(-50%)',
               width: 560, maxHeight: 480, background:'var(--white)',
               border:'1px solid var(--n-200)', borderRadius:'var(--r-lg)',
               boxShadow:'0 20px 60px rgba(11,12,16,.15)', overflow:'hidden',
               zIndex: 9999 }}>
      <Command.Input placeholder="Rechercher une commande, un store, une action…"
        style={{ width:'100%', padding:'14px 16px', fontSize:15,
                 fontFamily:'var(--font-body)', border:'none', borderBottom:'1px solid var(--n-200)',
                 outline:'none', background:'transparent', color:'var(--black)' }} />
      <Command.List style={{ padding:'8px', maxHeight:380, overflow:'auto' }}>
        <Command.Empty style={{ padding:'24px', textAlign:'center', color:'var(--n-500)',
                                fontSize:14, fontFamily:'var(--font-body)' }}>
          Aucun résultat
        </Command.Empty>
        <Command.Group heading="KYC en attente">
          <Command.Item onSelect={() => { /* navigate */ setOpen(false) }}>
            Jean Mézidor — Reçu il y a 2h
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  )
}
```

**Style Command Palette (tokens uniquement, pas Tailwind) :**
```css
[cmdk-group-heading] {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: .05em;
  color: var(--n-500);
  padding: 6px 8px 2px;
}
[cmdk-item] {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 10px;
  border-radius: var(--r-sm);
  font-size: 14px; font-family: var(--font-body);
  color: var(--black); cursor: pointer;
}
[cmdk-item][aria-selected='true'] { background: var(--n-50); }
```

**Keyboard nav dans les listes (hook) :**
```typescript
// lib/hooks/useKeyboardList.ts
export function useKeyboardList(items: unknown[], onSelect: (i: number) => void) {
  const [cursor, setCursor] = useState(-1)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'j' || e.key === 'ArrowDown') setCursor(c => Math.min(c+1, items.length-1))
      if (e.key === 'k' || e.key === 'ArrowUp') setCursor(c => Math.max(c-1, 0))
      if (e.key === 'Enter' && cursor >= 0) onSelect(cursor)
      if (e.key === 'Escape') setCursor(-1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [cursor, items.length, onSelect])
  return cursor
}
```

**Statuts commande (pastilles) :**
```typescript
const STATUS = {
  received:   { label: 'Reçue',            dot: 'var(--lagon-300)' },
  preparing:  { label: 'En préparation',   dot: '#EF9F27' },
  ready:      { label: 'Prête',            dot: 'var(--success)' },
  picked:     { label: 'Retirée',          dot: 'var(--n-500)' },
  dispute:    { label: 'Litige',           dot: 'var(--error)' },
} as const

function StatusDot({ status }: { status: keyof typeof STATUS }) {
  const { label, dot } = STATUS[status]
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13,
                   fontFamily:'var(--font-body)', color:'var(--n-700)' }}>
      <span style={{ width:8, height:8, borderRadius:'50%', background:dot, flexShrink:0 }}
            aria-hidden />
      {label}
    </span>
  )
}
```

---

## A.5 · Micro-interactions Framer-style

**Chaque interaction a un timing précis.** Pas de valeurs ad hoc.

### Press (tap)
```css
.btn { transition: transform var(--t-instant) var(--ease-out),
                   background var(--t-fast) var(--ease-out); }
.btn:active { transform: scale(0.96); }
```

### Hover (cartes)
```css
.card {
  transition: transform var(--t-normal) var(--ease-out),
              box-shadow var(--t-normal) var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(11,12,16,.12);
  }
}
```

### Focus
```css
:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}
```

### Bouton à états (état transitoire)
```typescript
// components/ui/StateButton.tsx — "Copier" → "Copié ✓" → retour
'use client'
import { useState } from 'react'

export function CopyButton({ value }: { value: string }) {
  const [state, setState] = useState<'idle'|'done'>('idle')
  const copy = async () => {
    await navigator.clipboard.writeText(value)
    setState('done')
    setTimeout(() => setState('idle'), 2000)
  }
  return (
    <button onClick={copy} style={{ position:'relative', overflow:'hidden' }}>
      <span style={{ display:'flex', flexDirection:'column',
                     transition: `transform var(--t-fast) var(--ease-out)`,
                     transform: state === 'done' ? 'translateY(-100%)' : 'translateY(0)' }}>
        <span>Copier</span>
        <span style={{ position:'absolute', top:'100%' }}>Copié ✓</span>
      </span>
    </button>
  )
}
```

### Toast (sileo) — obsolète : voir « Mises à jour » en tête (Sonner, `useToast()`)
```typescript
// lib/toast.ts — wrapper autour de sileo
import { toast as sToast } from 'sileo'

export const toast = {
  success: (title: string, detail?: string) =>
    sToast({ title, detail, variant: 'success', duration: 1800 }),
  error: (title: string, detail?: string) =>
    sToast({ title, detail, variant: 'error', duration: 0 }),  // erreurs : persistantes
  info: (title: string, detail?: string) =>
    sToast({ title, detail, duration: 1800 }),
}
```

**Règles toast :**
- Position : haut-droite desktop, haut-centré mobile (sous l'encoche)
- 1 800ms pour les succès et info ; erreurs restent jusqu'à fermeture manuelle
- Jamais deux toasts simultanément : file d'attente interne à sileo
- Pas de toast si le résultat est déjà visible à l'écran

### Skeleton loading (pas de spinner tournant)
```css
.skeleton {
  position: relative;
  background: var(--n-200);
  overflow: hidden;
  border-radius: var(--r-sm);
}
.skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg,
    transparent 0%,
    rgba(247,248,248,.8) 50%,
    transparent 100%);
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer {
  from { transform: translateX(-100%); }
  to   { transform: translateX(100%); }
}
```

---

## A.6 · Layout dashboard Notion-style

**Ce qu'on prend de Notion :**
- Sidebar en groupes logiques, sous-items indentés 16px
- Vues multiples sur les listes (toggle liste / kanban)
- Max-width 1200px centré même sur grands écrans
- Breadcrumb léger dans le topbar sur les pages profondes
- Aucun titre répété : topbar porte le titre, la page commence directement au contenu

**Sidebar nav (groupes) :**
```typescript
const SELLER_NAV = [
  { label: 'Accueil', icon: 'ti-home', href: '/seller' },
  { type: 'separator' },
  { label: 'Catalogue', icon: 'ti-package', href: '/seller/products',
    children: [
      { label: 'Mes produits', href: '/seller/products' },
      { label: 'Stock',        href: '/seller/stock' },
    ]
  },
  { label: 'Commandes', icon: 'ti-shopping-cart', href: '/seller/orders' },
  { type: 'separator' },
  { label: 'Marketing',   icon: 'ti-megaphone',    href: '/seller/marketing' },
  { label: 'Finances',    icon: 'ti-wallet',        href: '/seller/finance' },
  { type: 'separator' },
  { label: 'Statistiques', icon: 'ti-chart-bar',   href: '/seller/stats' },
  { type: 'separator' },
  { label: 'Mon store',  icon: 'ti-store',          href: '/seller/store' },
  { label: 'Compte',     icon: 'ti-user',            href: '/seller/account' },
]
```

**Toggle de vue commandes :**
```typescript
// 3 icônes, pas de labels — les icônes sont assez parlantes ici
const VIEWS = [
  { icon: 'ti-list',      value: 'list' },
  { icon: 'ti-layout-grid', value: 'grid' },
  { icon: 'ti-columns',   value: 'kanban' },
] as const
```

**Règle page-header :**
```
[ Breadcrumb léger ]                   [ Actions ]
Titre de la page (Fraunces Medium 22px)
```
Jamais le titre de la sidebar répété dans la page. Le `<h1>` est présent pour les lecteurs d'écran avec `class="sr-only"` si la page commence par un conteneur visuellement évident.

---

## A.7 · Filtres style Airbnb (commandes + produits)

**Principe Airbnb :** filtres toujours visibles (pills), résultat en temps réel, état vide illustré.

**Composant `FilterBar` :**
```typescript
// components/proto/filter-bar.tsx
'use client'
import { useCallback, useTransition } from 'react'
import { useRouter, useSearchParams } from '@/lib/i18n/navigation'

const PILL_STYLE = (active: boolean): React.CSSProperties => ({
  display: 'inline-flex', alignItems: 'center', gap: 6,
  padding: '5px 12px', borderRadius: 20,
  fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500,
  cursor: 'pointer', userSelect: 'none',
  border: active ? '1.5px solid var(--lagon-500)' : '1px solid var(--n-200)',
  background: active ? 'var(--lagon-100)' : 'var(--white)',
  color: active ? 'var(--lagon-700)' : 'var(--n-700)',
  transition: `background var(--t-fast), border-color var(--t-fast)`,
})

export function FilterBar({ filters, activeFilter, onFilter }:
  { filters: { label: string; value: string; count?: number }[];
    activeFilter: string;
    onFilter: (v: string) => void }) {
  return (
    <div role="group" aria-label="Filtrer les commandes"
         style={{ display:'flex', gap:8, flexWrap:'wrap', padding:'12px 0' }}>
      {filters.map(f => (
        <button key={f.value} onClick={() => onFilter(f.value)}
                style={PILL_STYLE(activeFilter === f.value)}
                aria-pressed={activeFilter === f.value}>
          {f.label}
          {f.count != null && f.count > 0 && (
            <span style={{ background:'var(--lagon-500)', color:'var(--white)',
                           borderRadius:10, padding:'1px 6px', fontSize:11 }}>
              {f.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
```

**Debounce pour la recherche :**
```typescript
// lib/hooks/useDebounce.ts
import { useEffect, useState } from 'react'
export function useDebounce<T>(value: T, delay = 150): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}
```

**Tri (dropdown) :**
```
[Filtres pills]                              [Trier par : Date ▾]
─────────────────────────────────────────────────────────────────
  ... liste ...
```
Le dropdown de tri est aligné à droite. Options : Plus récentes · Plus anciennes · Montant ↑ · Montant ↓.

---

# SECTION B — App acheteur + Landing page

## B.1 · Typographie Pentagram-inspired

**Principe Pentagram :** la typographie EST la mise en page. Elle hiérarchise sans avoir besoin d'icônes, de badges ou de couleurs.

### Échelle complète Prelakay

| Niveau | Taille / Line-height | Police | Poids | Usage |
|---|---|---|---|---|
| **Display** | 40px / 48px (mobile 32/40) | Fraunces | SemiBold | Hero landing |
| **H1** | 28px / 36px | Fraunces | SemiBold | Titre de page |
| **H2** | 22px / 30px | Fraunces | Medium | Titre de section |
| **H3-dash** | 15px / 22px | Fraunces | Medium | Titre section dashboard |
| **Metric** | 28px / 36px | Onest | SemiBold | Chiffres KPI |
| **Body-lg** | 16px / 26px | Onest | Regular | Description produit |
| **Body** | 14px / 22px | Onest | Regular | Texte courant |
| **Label** | 12px / 16px | Onest | Medium, `ls: .03em` | Labels tableau |
| **Caption** | 11px / 15px | Onest | Regular | Timestamps, metadata |

```css
/* tokens typographiques */
.text-display { font-family: var(--font-heading); font-size: 40px; line-height: 1.2; font-weight: 600; }
.text-h1      { font-family: var(--font-heading); font-size: 28px; line-height: 1.28; font-weight: 600; }
.text-h2      { font-family: var(--font-heading); font-size: 22px; line-height: 1.36; font-weight: 500; }
.text-h3-dash { font-family: var(--font-heading); font-size: 15px; line-height: 1.46; font-weight: 500; }
.text-metric  { font-family: var(--font-body);    font-size: 28px; line-height: 1.28; font-weight: 600; }
.text-body-lg { font-family: var(--font-body);    font-size: 16px; line-height: 1.62; }
.text-body    { font-family: var(--font-body);    font-size: 14px; line-height: 1.57; }
.text-label   { font-family: var(--font-body);    font-size: 12px; line-height: 1.33; font-weight: 500; letter-spacing: .03em; }
.text-caption { font-family: var(--font-body);    font-size: 11px; line-height: 1.36; }
```

**Règles Pentagram appliquées à Prelakay :**

1. **Hierarchie par poids, pas par taille.** Un titre de section dashboard en Fraunces Medium 15px domine un paragraphe Onest Regular 14px sans avoir besoin d'être plus grand.

2. **Données chiffrées : Onest SemiBold, unité séparée visuellement.**
```typescript
// Bon : chiffre et unité sur deux lignes
<span class="text-metric">12 400</span>
<span class="text-caption" style={{ color:'var(--n-500)' }}>HTG disponibles</span>

// Pas ça : "12 400 HTG" sur une ligne avec le même poids
```

3. **Sentence case partout, sans exception.** Aucun `text-transform: uppercase`. Aucun `ALL CAPS`. Aucun titre de section en majuscules.

4. **Pas d'accent d'un seul mot.** Pas de mot en italique ou en couleur dans un titre. L'emphase vient de la hiérarchie, pas de la décoration.

5. **Largeur de ligne ≤ 80 caractères** pour le corps de texte. Sur desktop : `max-width: 65ch` sur les paragraphes.

6. **Fraunces pour l'émotion, Onest pour la clarté.** Le title d'une carte produit = Fraunces. Le prix = Onest SemiBold. Les métadonnées = Onest Regular.

---

## B.2 · Micro-interactions Framer (app acheteur)

Mêmes timings que la Section A, avec des additions mobiles.

**Carte produit au tap (mobile) :**
```css
.product-card {
  transition: transform var(--t-instant) var(--ease-out);
}
.product-card:active { transform: scale(0.97); }
```

**Bouton « Ajouter au panier » — état de succès :**
```typescript
// 3 états : idle → adding → added → retour idle après 1.5s
const STATES = {
  idle:   { label: 'Ajouter au panier', bg: 'var(--lagon-500)' },
  adding: { label: '...',               bg: 'var(--lagon-700)' },
  added:  { label: '✓ Ajouté',          bg: 'var(--success)' },
}
```

**Swipe-to-delete panier (mobile) :**
```typescript
// Utiliser le gesture handler natif avec pointer events
// Seuil : 80px de swipe → confirme la suppression
// Animation sortie : translateX(-100%) + opacity 0, 200ms ease-in
// Remplace la corbeille : plus naturel sur mobile
```

**Bouton wishlist (cœur) :**
```css
.wish-btn { transition: transform var(--t-fast) var(--spring-enter); }
.wish-btn.active { color: var(--error); }
.wish-btn:active { transform: scale(1.3); }
```

**Champ de recherche :**
```css
.search-input {
  transition: box-shadow var(--t-fast) var(--ease-out);
}
.search-input:focus {
  box-shadow: 0 0 0 2px var(--lagon-100), 0 0 0 3px var(--lagon-500);
}
```

---

## B.3 · Art direction Aesop (pages partenaires + landing)

**Ce qu'Aesop fait :** il laisse la matière parler. Photos de matières naturelles, blanc cassé, texte ample, rien de superflu.

**Appliqué à Prelakay :** les pages partenaires ont une photographie forte et du texte clair. Pas de décorations, pas d'illustrations génériques.

**Structure d'une page partenaire :**
```
┌── HERO (100vh, photo plein cadre) ──────────────────────┐
│  [photo : contexte local haïtien — validée par Marc]    │
│  voile lagon-900 à 40% opacity                          │
│                                                          │
│  Logo Prelakay (blanc)                                   │
│                                                          │
│  Devenez partenaire                                      │
│  de paiement                                             │
│                                                          │
│  [Candidater maintenant]                                 │
└──────────────────────────────────────────────────────────┘

┌── POURQUOI (fond blanc, 2 colonnes desktop) ────────────┐
│  Chiffre isolé         Texte court (3 lignes max)        │
│  12 stores             Rejoignez le premier réseau       │
│  pilotes               d'achat local d'Haïti.            │
│                                                          │
│  → Liste numérotée seulement si c'est une séquence       │
└──────────────────────────────────────────────────────────┘

┌── ÉTAPES (fond lagon-900, blanc) ───────────────────────┐
│  1  Candidatez en ligne    2  Validation    3  Lancez   │
└──────────────────────────────────────────────────────────┘

┌── FAQ (fond blanc, accordéon Radix) ────────────────────┐
└──────────────────────────────────────────────────────────┘

┌── CTA final (fond lagon-500) ───────────────────────────┐
│  [Candidater →]                                          │
└──────────────────────────────────────────────────────────┘
```

**Règles Aesop pour Prelakay :**

```css
/* Hero photo avec voile lagon */
.partner-hero {
  position: relative;
  height: 100svh;
  display: flex; flex-direction: column;
  justify-content: flex-end;
  padding: 60px 40px;
  color: var(--white);
}
.partner-hero .overlay {
  position: absolute; inset: 0;
  background: var(--lagon-900);
  opacity: 0.42;
}
.partner-hero h1 {
  font-family: var(--font-heading);
  font-size: clamp(36px, 6vw, 72px);
  font-weight: 600;
  line-height: 1.1;
  max-width: 12ch;  /* court, percutant */
  position: relative;
}
```

**Pas de compteurs dans le bandeau hero** (aucun vrai chiffre disponible → pas de chiffre).

**Photos :** uniquement celles validées par Marc dans `lib/data/mock/partnerImages.ts`. Claude ne choisit pas de photos Unsplash de sa propre initiative.

---

## B.4 · Landing page Stripe-style

**Ce qu'on prend de Stripe :**
- Hero sans ambiguïté : 5 mots maximum pour la proposition de valeur
- Preuve sociale immédiate, chiffres réels (ou pas de chiffres)
- Interface en illustration dans le hero (mockup, pas un photo-stock)
- Section prix en tableau comparatif, plan recommandé mis en avant
- Footer dense mais lisible en colonnes

**Structure landing Prelakay :**
```
┌── NAV (sticky, fond blanc, border-bottom au scroll) ─────┐
│  Logo   Stores · Acheteurs · Plans · À propos  [Rejoindre]│
└───────────────────────────────────────────────────────────┘

┌── HERO (centré, max-width 900px) ────────────────────────┐
│                                                           │
│  Votre boutique,                                          │
│  accessible depuis Haïti.               ← 5 mots         │
│                                                           │
│  Vendre localement, être trouvé par les vôtres.           │
│                                                           │
│  [Enregistrer ma boutique]  Gratuit pour commencer        │
│                                                           │
│  [mockup mobile de l'app — SVG ou composant React]        │
│                                                           │
└───────────────────────────────────────────────────────────┘

┌── CONFIANCE (3 chiffres vrais OU supprimés) ─────────────┐
│  20 stores pilotes · Les Cayes · Prête pour retrait       │
└───────────────────────────────────────────────────────────┘

┌── COMMENT ÇA MARCHE (3 étapes, horizontal desktop) ──────┐
│  Cherchez → Achetez → Retirez en magasin                 │
└───────────────────────────────────────────────────────────┘

┌── POUR LES VENDEURS (feature list) ──────────────────────┐
│  Géolocalisation · PrelakayPay · Avis vérifiés · Coins    │
└───────────────────────────────────────────────────────────┘

┌── PLANS (tableau, plan Business mis en avant) ────────────┐
│  Free | Commerce | Business* | Business+                  │
└───────────────────────────────────────────────────────────┘

┌── CTA FINAL ──────────────────────────────────────────────┐
│  Rejoignez les premiers stores · [Enregistrer gratuitement]│
└───────────────────────────────────────────────────────────┘

┌── FOOTER (fond lagon-900, blanc) ─────────────────────────┐
│  Logo                                                     │
│  Produit     Stores     Légal     Grandou Agency          │
│  © 2026 Prelakay. Grandou Agency, Les Cayes, Haïti.       │
└───────────────────────────────────────────────────────────┘
```

**Nav au scroll :**
```typescript
// La nav prend une ombre au scroll — pas de background coloré
useEffect(() => {
  const handler = () => {
    nav.style.borderBottom = window.scrollY > 0
      ? '1px solid var(--n-200)'
      : '1px solid transparent'
  }
  window.addEventListener('scroll', handler, { passive: true })
  return () => window.removeEventListener('scroll', handler)
}, [])
```

**CTA hero :**
```css
.cta-primary {
  background: var(--lagon-500);
  color: var(--white);
  padding: 14px 28px;
  border-radius: var(--r-sm);
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 15px;
  border: none;
  cursor: pointer;
  transition: background var(--t-fast) var(--ease-out),
              transform var(--t-instant) var(--ease-out);
}
.cta-primary:hover { background: var(--lagon-700); }
.cta-primary:active { transform: scale(0.97); }
```

---

## B.5 · Recherche + filtres (Discovery — style Airbnb)

**Principe :** la barre de recherche est le premier élément de chaque page racine sur mobile. Les filtres sont en pills, toujours visibles, pas derrière un bouton.

**Autocomplétion :**
```typescript
// Debounce 150ms → requête Supabase → 5 suggestions max
// Catégories d'abord, puis stores, puis produits
// La partie tapée est en gras dans la suggestion

function highlight(text: string, query: string) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase())
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <strong>{text.slice(idx, idx + query.length)}</strong>
      {text.slice(idx + query.length)}
    </>
  )
}
```

**Filtres Discovery :**
```
Pills : [Pour vous] [Près de vous] [Tech & Toys] [Mode] [Maison] […]
Tri : [Pertinence ▾]    Filtres : [Prix ▾] [Distance ▾] [Note ▾]
```

**Règle d'affichage distance :**
- < 1 km : « À 400 m »
- 1–10 km : « À 3,2 km »
- > 10 km : « Envoi disponible » (si livraison) ou pas de distance

---

## Checklist globale — avant chaque PR

**Nettoyage design (obligatoire)**
- [ ] 0 dégradé en background (sauf KPI tiles et badge Prelakay+)
- [ ] 0 badge décoratif (un badge = une info actionnable)
- [ ] 0 carte dans une carte
- [ ] Arrondis intérieurs ≤ extérieurs − padding
- [ ] 0 animation en boucle (sauf skeleton shimmer)
- [ ] `prefers-reduced-motion` respecté

**Typographie**
- [ ] Sentence case partout — aucun ALL CAPS
- [ ] Aucun mot accentué seul dans un titre
- [ ] Chiffres KPI en Onest SemiBold, unité séparée
- [ ] `max-width: 65ch` sur les paragraphes

**Accessibilité (WCAG 2.2 AA)**
- [ ] Contraste texte ≥ 4.5:1
- [ ] Focus visible sur tous les éléments interactifs
- [ ] Touch targets ≥ 44×44px (`::after` si nécessaire)
- [ ] Labels sur tous les inputs
- [ ] Icônes seules ont `aria-label`
- [ ] Keyboard navigation complète

**Performance mobile**
- [ ] Images via Cloudflare R2 + `next/image` + `sizes` correct
- [ ] Graphiques Nivo en `next/dynamic` sous la ligne de flottaison
- [ ] Carte Google Maps (`components/maps/GMap.tsx`) chargée à la demande
- [ ] `hover` derrière `@media (hover: hover) and (pointer: fine)`

**États**
- [ ] État vide illustré (Storyset Bro) + action suggérée
- [ ] État d'erreur avec message actionnable
- [ ] État de chargement : skeleton uniquement

---

## Ce que ce skill ne contient pas

| Sujet | Où c'est |
|---|---|
| Tokens de couleur exacts | `design-prelakay.md v1.1` |
| Liste complète des dépendances npm | `docs/prelakay-docs/dev/05-RULES.md` |
| Intégration paiement MonCash/Stripe | `docs/prelakay-docs/dev/02-MONCASH-SETUP.md` |
| Variables d'environnement | `docs/prelakay-docs/dev/03-GEMINI-ENV.md` |
| Structure des tables Supabase | `05-backend.md` |
| Fonctionnalités par version | `CHANGELOG.md` |
| Points ouverts | `docs/openQuestions.md` |
