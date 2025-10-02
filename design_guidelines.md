# Access Haiti - Directives de Branding & Design Web

## 📋 Introduction

Access Haiti est un fournisseur de télécommunications en Haïti offrant Internet Fibre, services mobiles 4G LTE et forfaits TV. Notre identité visuelle s'inspire de l'approche audacieuse et centrée sur les produits de Verizon, tout en maintenant notre propre personnalité de marque.

### Positionnement de Marque
- **Mission**: Connecter Haïti avec des services Internet, TV et mobile de qualité supérieure
- **Valeurs**: Fiabilité, Innovation, Connectivité, Service client d'excellence
- **Ton**: Confiant mais accessible, inspirant, technologique
- **Promesse**: Connectivité fiable et service VIP pour tous les Haïtiens

---

## 🎨 Palette de Couleurs

### Couleurs Principales

#### Rouge Access Haiti (Primaire)
```
HSL: 0 85% 50%
HEX: #F20D0D
RGB: 242, 13, 13
Usage: Boutons CTA, liens, éléments de marque, accents
```

#### Navy (Secondaire)
```
HSL: 220 40% 15%
HEX: #17213D
RGB: 23, 33, 61
Usage: Titres, texte important, arrière-plans sombres
```

#### Noir / Gris
```
Noir: #000000 (texte principal en mode clair)
Gris foncé: hsl(220, 15%, 20%) (texte secondaire)
Gris moyen: hsl(220, 10%, 50%) (texte tertiaire)
Gris clair: hsl(220, 10%, 90%) (bordures, arrière-plans)
```

#### Neutres
```
Blanc: #FFFFFF
Arrière-plan clair: hsl(0, 0%, 98%)
Arrière-plan carte: hsl(0, 0%, 100%)
```

### Règle 60/30/10
- **60%**: Couleur neutre (blanc/gris clair) pour arrière-plans
- **30%**: Navy pour textes et éléments structurels
- **10%**: Rouge Access Haiti pour CTAs et accents

### Contraste & Accessibilité
- **Minimum WCAG AA**: Ratio de contraste 4.5:1 pour texte normal
- **Minimum WCAG AAA**: Ratio de contraste 7:1 pour texte important
- Toujours tester le contraste entre texte et arrière-plan
- Utiliser des variantes de couleur pour assurer la lisibilité

---

## ✍️ Typographie

### Police Principale: Inter

Access Haiti utilise **Inter** comme police principale, une alternative moderne et accessible à Verizon NHG.

#### Hiérarchie Typographique

```css
/* H1 - Titres Héros */
font-size: 3.5rem (56px)
font-weight: 800 (Extra Bold)
line-height: 1.1
letter-spacing: -0.02em
Usage: Titres de pages principales, hero sections

/* H2 - Titres de Section */
font-size: 2.5rem (40px)
font-weight: 700 (Bold)
line-height: 1.2
letter-spacing: -0.01em
Usage: Titres de sections principales

/* H3 - Sous-titres */
font-size: 1.875rem (30px)
font-weight: 600 (Semi-Bold)
line-height: 1.3
Usage: Sous-sections, titres de cartes

/* H4 - Titres Mineurs */
font-size: 1.25rem (20px)
font-weight: 600 (Semi-Bold)
line-height: 1.4
Usage: Petits titres, labels de groupe

/* Corps de Texte */
font-size: 1rem (16px)
font-weight: 400 (Regular)
line-height: 1.6
Usage: Paragraphes, contenu principal

/* Texte Secondaire */
font-size: 0.875rem (14px)
font-weight: 400 (Regular)
line-height: 1.5
color: muted-foreground
Usage: Descriptions, métadonnées

/* Petit Texte */
font-size: 0.75rem (12px)
font-weight: 500 (Medium)
line-height: 1.4
Usage: Labels, légendes, notes de bas de page
```

#### Espacement Typographique
- **Interlignage (Leading)**: 1.5× la taille de police pour le corps
- **Espacement entre paragraphes**: 1.5em
- **Espacement après titres**: 0.5em

---

## 📐 Système de Design - Grille & Espacement

### Grille de Base
```
Desktop (>= 1024px):
  - Container max-width: 1280px (7xl)
  - Padding horizontal: 24px (6)
  - Colonnes: 12

Tablet (768-1023px):
  - Container max-width: 100%
  - Padding horizontal: 16px (4)
  - Colonnes: 8

Mobile (< 768px):
  - Container max-width: 100%
  - Padding horizontal: 16px (4)
  - Colonnes: 4
```

### Échelle d'Espacement
Utiliser l'échelle Tailwind pour cohérence:
```
Micro: 4px (1), 8px (2)
Petit: 12px (3), 16px (4)
Moyen: 24px (6), 32px (8)
Grand: 48px (12), 64px (16)
Extra-grand: 96px (24), 128px (32)
```

### Coins Arrondis (Border Radius)
```
Petits composants (badges, pills): 4px (rounded-sm)
Composants standards (cards, inputs): 8px (rounded-md)
Boutons: 8px (rounded-md)
Éléments larges (modals, panels): 12px (rounded-lg)
Cercles/Pills complets: 9999px (rounded-full)
```

### Padding Proportionnel
- **Cartes**: padding 24px (6) sur desktop, 16px (4) sur mobile
- **Sections**: padding vertical 96px (24) sur desktop, 64px (16) sur mobile
- **Conteneurs**: padding 10-24% de la largeur selon la taille

---

## 🎯 Composants & Éléments UI

### Boutons (CTAs)

#### Variantes de Boutons
```
Primary (default):
  - Background: Rouge Access Haiti
  - Text: Blanc
  - Border: Aucune
  - Hover: Assombrissement subtil (hover-elevate)
  - Active: Assombrissement plus prononcé (active-elevate-2)

Secondary:
  - Background: Gris clair
  - Text: Navy
  - Border: Aucune
  - Hover: hover-elevate
  - Active: active-elevate-2

Outline:
  - Background: Transparent
  - Text: Rouge/Navy
  - Border: 1px solid
  - Hover: Background léger + hover-elevate
  - Active: active-elevate-2

Ghost:
  - Background: Transparent
  - Text: Foreground
  - Border: Aucune
  - Hover: Background subtil + hover-elevate
```

#### Tailles de Boutons
```
Default: min-h-9 (36px), padding-x: 16px, text: 14px
Small (sm): min-h-8 (32px), padding-x: 12px, text: 13px
Large (lg): min-h-10 (40px), padding-x: 20px, text: 16px
Icon: h-9 w-9 (36px × 36px), padding: 0
```

#### États des Boutons
- **Normal**: Couleur de base
- **Hover**: Utiliser `hover-elevate` (jamais hover:bg-* manuellement)
- **Active/Pressed**: Utiliser `active-elevate-2`
- **Focus**: Ring de focus visible pour accessibilité
- **Disabled**: Opacité 50%, cursor not-allowed

### Cartes (Cards)

```
Structure:
  - Background: bg-card (blanc)
  - Border: 1px solid border (subtil)
  - Border-radius: rounded-md (8px)
  - Padding: p-6 (24px)
  - Shadow: Aucune par défaut

Hover:
  - Ajouter hover-elevate pour élévation subtile
  - Transition: 200-300ms

Composants:
  - CardHeader: Titre + description
  - CardContent: Contenu principal
  - CardFooter: Actions/CTAs
```

### Formulaires

#### Champs de Saisie
```
Input / Textarea:
  - Border: 1px solid border
  - Border-radius: rounded-md (8px)
  - Padding: px-3 py-2
  - Focus: Ring rouge Access Haiti
  - Disabled: Opacité 50%, background gris
```

#### Select / Dropdown
```
  - Style cohérent avec inputs
  - Icône chevron à droite
  - Menu dropdown avec shadow-lg
  - Options hover avec background subtil
```

#### Checkboxes / Radio
```
  - Utiliser composants Radix UI
  - État checked: Rouge Access Haiti
  - Border-radius: 4px (checkbox), 50% (radio)
```

### Icônes

```
Source: Lucide React
Taille standard: 16-24px
Couleur: currentColor (hérite du texte)
Usage: Toujours avec aria-label si seule

Tailles:
  - Petit: w-4 h-4 (16px)
  - Moyen: w-5 h-5 (20px)  
  - Grand: w-6 h-6 (24px)
  - Extra: w-8 h-8 (32px)
```

---

## 🖼️ Imagerie & Logo

### Logo Access Haiti

#### Utilisation
```
Primary: "ACCESS" (rouge) + "HAITI" (noir)
Format: Texte stylisé, font-weight: 900
Taille minimale: 120px largeur
Zone de sécurité: 20% de la hauteur du logo sur tous côtés

Variantes:
  - Logo complet (desktop)
  - Logo abrégé "AH" (mobile, si nécessaire)
  - Monochrome blanc (sur fonds sombres)
  - Monochrome noir (sur fonds clairs)

Interdictions:
  ❌ Déformation
  ❌ Rotation
  ❌ Changement de couleurs non autorisées
  ❌ Ombres ou effets
  ❌ Placement sur images sans contraste suffisant
```

### Photographie & Images

#### Style Photographique
- **Sujets**: Personnes connectées, familles haïtiennes, technologies
- **Ambiance**: Moderne, optimiste, chaleureux
- **Composition**: Nette, bien éclairée, haute résolution
- **Traitement**: Couleurs naturelles, léger contraste

#### Overlay sur Images
```
Pour Hero Sections:
  - Gradient sombre: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6))
  - Assure lisibilité du texte blanc
  - Fonctionne en mode clair et sombre
```

#### Images de Produits
- Appareils réels (routeurs, téléphones, décodeurs)
- Fond neutre ou contexte d'utilisation
- Haute résolution (2x pour Retina)
- Format WebP avec fallback PNG/JPG

---

## 🎬 Animations & Transitions

### Principes de Mouvement
```
Durée:
  - Micro-interactions: 150-200ms
  - Transitions standard: 200-300ms
  - Animations complexes: 300-500ms
  - Max: 500ms (éviter lenteur)

Easing:
  - ease-out: Éléments qui entrent
  - ease-in: Éléments qui sortent
  - ease-in-out: Mouvements bidirectionnels
```

### Interactions Standards

#### Hover Effects
```css
/* Utiliser la classe utility hover-elevate */
.hover-elevate {
  /* Élève subtilement la couleur de fond */
  /* Fonctionne sur n'importe quel background */
  /* Compatible dark mode */
}
```

#### Active/Pressed Effects
```css
/* Utiliser la classe utility active-elevate-2 */
.active-elevate-2 {
  /* Élévation plus prononcée pour feedback tactile */
  /* Compatible avec hover-elevate */
}
```

#### Transitions de Page
```
Fade-in: Opacité 0 → 1 (300ms)
Slide-up: Transform translateY(20px) → 0 (300ms)
Scale: Transform scale(0.95) → 1 (200ms)
```

#### Loading States
- Spinner circulaire (rouge Access Haiti)
- Skeleton screens pour contenu
- Progress bar linéaire pour étapes

### Règles d'Animation
✅ **À faire**:
- Animations subtiles et rapides
- Feedback visuel immédiat
- Respecter prefers-reduced-motion

❌ **À éviter**:
- Animations trop longues (>500ms)
- Mouvements distrayants
- Animations bloquantes
- Effets qui causent nausée

---

## ♿ Accessibilité (WCAG AA/AAA)

### Contraste de Couleurs
```
Texte normal (< 18px):
  - Minimum: 4.5:1 (AA)
  - Recommandé: 7:1 (AAA)

Texte large (>= 18px ou 14px bold):
  - Minimum: 3:1 (AA)
  - Recommandé: 4.5:1 (AAA)

Éléments UI:
  - Minimum: 3:1 (AA)
```

### Navigation Clavier
```
Focus visible:
  - Ring de 2px autour des éléments
  - Couleur: Rouge Access Haiti
  - Offset: 2px
  - Tous éléments interactifs doivent être focusables

Tab Order:
  - Logique et prévisible
  - De gauche à droite, haut en bas
  - Skip links pour navigation rapide
```

### États de Focus
```css
/* Focus rings toujours visibles */
:focus-visible {
  outline: 2px solid hsl(0, 85%, 50%);
  outline-offset: 2px;
}

/* Jamais outline: none sans alternative */
```

### Attributs Sémantiques
```html
<!-- Boutons avec labels -->
<button aria-label="Fermer le menu">
  <XIcon />
</button>

<!-- Images avec alt text -->
<img src="router.jpg" alt="Routeur WiFi Access Haiti Pro" />

<!-- Régions landmark -->
<nav aria-label="Navigation principale">
<main aria-label="Contenu principal">
<aside aria-label="Informations complémentaires">
```

### Lecteurs d'Écran
- Texte alternatif descriptif pour toutes images
- Labels pour tous les champs de formulaire
- États ARIA (aria-expanded, aria-selected, etc.)
- Live regions pour notifications (aria-live)

---

## 📱 Design Responsive

### Breakpoints
```
Mobile: < 640px (sm)
Tablet: 640px - 1023px (md, lg)
Desktop: >= 1024px (xl, 2xl)
```

### Approche Mobile-First

#### Navigation
```
Mobile:
  - Menu hamburger
  - Overlay plein écran
  - Liens empilés verticalement
  - Logo centré ou à gauche

Desktop:
  - Barre de navigation horizontale
  - Mega menu si nécessaire
  - Logo à gauche, liens au centre, CTAs à droite
```

#### Cartes & Grilles
```
Mobile: 1 colonne
Tablet: 2 colonnes
Desktop: 3-4 colonnes

Gap:
  Mobile: gap-4 (16px)
  Desktop: gap-6 (24px)
```

#### Typographie Responsive
```
H1:
  Mobile: text-4xl (36px)
  Desktop: text-5xl ou 6xl (48-60px)

H2:
  Mobile: text-3xl (30px)
  Desktop: text-4xl ou 5xl (36-48px)

Corps:
  Mobile: text-base (16px)
  Desktop: text-base ou lg (16-18px)
```

#### Images Responsive
```html
<!-- Utiliser srcset pour images adaptées -->
<img
  src="image-800w.jpg"
  srcset="image-400w.jpg 400w, image-800w.jpg 800w, image-1200w.jpg 1200w"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  alt="Description"
/>
```

### Touch Targets
```
Minimum: 44px × 44px (iOS)
Recommandé: 48px × 48px (Android)
Espacement entre targets: minimum 8px
```

---

## 🎨 Contenu & Rédaction (Copy)

### Ton & Voix
- **Voix**: Confiant, expert, accessible
- **Ton**: Inspirant, professionnel mais chaleureux, serviable
- **Style**: Direct, voix active, vocabulaire clair

### Structure du Contenu
```
Titres:
  - Concis (5-8 mots max)
  - Orientés bénéfice utilisateur
  - Verbes d'action

Paragraphes:
  - Courts (2-3 phrases)
  - Une idée par paragraphe
  - Utiliser listes à puces

CTAs:
  - Verbes d'action clairs
  - Créer urgence/valeur
  - Exemples: "Découvrir", "Commencer", "Souscrire maintenant"
```

### Usage des Termes
- **Access Haiti**: Première mention complète
- **Produits**: Toujours avec majuscule (Fiber Pro, Alèz, TeleHaiti)
- **Prix**: Format cohérent ($XX ou HTG XXX)
- **Garanties**: "Garantie 2 ans", "Support 24/7" (pas de variations)

### Langues
- **Français**: Page principale, services résidentiels
- **Anglais**: Page Mobile (matching official materials)
- **Créole**: Si demandé par l'utilisateur

---

## ✅ Brand Compliance Checklist

### Logo & Identité
- [ ] Logo Access Haiti utilisé correctement (couleurs, taille)
- [ ] Zone de sécurité respectée (20% hauteur logo)
- [ ] Pas de déformation, rotation ou effet non autorisé
- [ ] Variante appropriée selon fond (clair/sombre)

### Couleurs
- [ ] Palette Access Haiti respectée (Rouge #F20D0D, Navy #17213D)
- [ ] Règle 60/30/10 appliquée
- [ ] Contraste WCAG AA minimum (4.5:1)
- [ ] Pas de couleurs non autorisées

### Typographie
- [ ] Police Inter utilisée partout
- [ ] Hiérarchie typographique correcte (H1-H4)
- [ ] Leading et tracking appropriés
- [ ] Tailles de police lisibles (min 16px corps)

### Mise en Page
- [ ] Grille respectée (max-width, padding)
- [ ] Espacement cohérent (échelle Tailwind)
- [ ] Coins arrondis standards (4px, 8px)
- [ ] Alignements corrects

### Composants UI
- [ ] Boutons: variantes correctes, états hover/focus
- [ ] Formulaires: styles cohérents, labels présents
- [ ] Cartes: padding, borders, shadows appropriés
- [ ] Icônes: taille et couleur cohérentes

### Imagerie
- [ ] Images haute résolution (2x Retina)
- [ ] Overlay/gradients pour lisibilité texte
- [ ] Alt text pour toutes images
- [ ] Format WebP avec fallback

### Accessibilité
- [ ] Contraste texte/fond suffisant
- [ ] Focus visible pour navigation clavier
- [ ] Attributs ARIA appropriés
- [ ] Textes alternatifs présents

### Responsive
- [ ] Design mobile-first
- [ ] Breakpoints respectés
- [ ] Touch targets 44px minimum
- [ ] Images et grilles adaptatives

### Performance
- [ ] Animations < 500ms
- [ ] Transitions fluides (ease-out/in)
- [ ] prefers-reduced-motion respecté
- [ ] Pas d'animations bloquantes

---

## 🔄 Processus de Validation

### Révision Design
1. **Auto-vérification**: Designer vérifie la checklist
2. **Peer Review**: Revue par un collègue
3. **Brand Compliance**: Vérification conformité marque
4. **Validation finale**: Approbation responsable marque

### Outils de Vérification
- **Contraste**: WebAIM Contrast Checker
- **Accessibilité**: WAVE, Lighthouse, axe DevTools
- **Responsive**: Chrome DevTools, BrowserStack
- **Performance**: Lighthouse, WebPageTest

### Documentation
- Fichiers maîtres: Figma/Sketch (si applicable)
- Assets: Logos SVG, images optimisées
- Composants: Storybook ou documentation React
- Code: GitHub avec PR reviews

---

## 📚 Ressources & Références

### Design System
- **Composants**: shadcn/ui (Radix UI + Tailwind)
- **Icônes**: Lucide React
- **Couleurs**: Tailwind CSS + custom HSL
- **Fonts**: Inter (Google Fonts)

### Outils
- **Prototypage**: Figma
- **Développement**: Vite, React, TypeScript
- **Tests**: Playwright (E2E), Lighthouse (Performance)
- **Accessibilité**: axe DevTools, NVDA/VoiceOver

### Standards
- **WCAG**: 2.1 niveau AA (minimum)
- **Responsive**: Mobile-first, progressive enhancement
- **Performance**: Core Web Vitals, <3s LCP
- **SEO**: Semantic HTML, meta tags, Open Graph

---

## 🎯 Exemples d'Application

### Page d'Accueil
- Hero avec overlay sombre + texte blanc
- CTA primaire rouge Access Haiti
- Grille de cartes services (3 colonnes desktop)
- Sections alternées (card/background)

### Page Produit
- Header sticky avec logo + navigation
- Images produit haute résolution
- Pricing cards avec highlight principal
- CTAs multiples (Souscrire, Comparer, Contact)

### Page Contact
- Formulaire centré, max-width 600px
- Champs avec validation inline
- Bouton submit large (lg) rouge
- Informations contact à côté (desktop)

### Page Mobile
- Navigation hamburger
- Accordéons pour sections
- CTAs fixes bottom bar
- Images optimisées pour mobile

---

**Dernière mise à jour**: Octobre 2024  
**Version**: 2.0 (Adapté de Verizon Brand Guidelines)  
**Maintenu par**: Équipe Design Access Haiti
