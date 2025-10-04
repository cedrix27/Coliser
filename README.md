# Frontend – Coliser Web App

## 1. Vision & objectifs
- Offrir une marketplace élégante et rassurante pour les voyageurs vendant des kilos et les acheteurs.
- Garantir une expérience fluide sur desktop/mobile avec un focus sur la conversion (inscription, publication, contact WhatsApp).
- Servir de vitrine crédible pour la marque Coliser avec un design premium inspiré des maquettes mais optimisé UX/UI.

## 2. Stack technique
- **Framework** : Next.js 14 (App Router) + TypeScript.
- **UI** : TailwindCSS, Shadcn/UI (Radix primitives), Lucide Icons.
- **State** : Server Components + React Query (API) + Zustand (UI locale légère).
- **Formulaires** : React Hook Form + Zod (validation côté client).
- **Upload** : UploadThing (ou alternative) pour billets & documents.
- **Auth** : Clerk (ou provider OIDC) — stub en attendant backend.
- **Tests** : Playwright (E2E), Vitest + Testing Library (unitaires).
- **Qualité** : ESLint (config Next), Prettier, Husky + lint-staged.
- **Storybook** : pour les composants UI.

## 3. Structure projet (à générer par create-next-app)
```
frontend/
  app/
    (marketing)/...
    (auth)/login/page.tsx
    dashboard/(layout).tsx
    annonces/
  components/
    ui/ (shadcn)
    layout/
    modules/
  lib/
  providers/
  styles/
  public/
```

## 4. UX flows prioritaires
1. Catalogue public (landing + annonces) accessible à tous.
2. Parcours inscription particulier & entreprise (forms multi-step).
3. Création d'autorisation (upload billet) puis publication d'annonce.
4. Profil détaillé avec avis + CTA WhatsApp.
5. Dashboard personnalisé (statut documents, annonces actives, avis, favoris).

## 5. UI design guidelines
- Palette : vert menthe (#47D7AC) & déclinaisons, neutres sable/gris chaleureux.
- Typo : Inter / Poppins, hiérarchie claire.
- Cartes arrondies (24px) + ombres douces.
- Illustrations 3D avatars + icônes minimalistes.
- Micro-interactions : hover states, skeleton loading, badges animés.

## 6. Roadmap d'implémentation
1. **Phase 0** – Setup : create-next-app, Tailwind, Shadcn, design tokens, layout global.
2. **Phase 1** – Pages marketing : Accueil, Comment ça marche, Annonces (lecture), Profil public.
3. **Phase 2** – Auth & Dashboard : login/register, onboarding documents, composant Upload.
4. **Phase 3** – Publication : wizard autorisation + annonce, listing perso.
5. **Phase 4** – Avis, favoris, intégration WhatsApp profonde.
6. **Phase 5** – Tests E2E & Storybook doc.

## 7. Commandes clés (prévisionnel)
```
# Installer les dépendances
pnpm install

# Démarrer le dev server
pnpm dev

# Lancer les tests
pnpm test

# Générer le build de prod
pnpm build && pnpm start
```

## 8. Conventions
- Dossiers modules = `modules/<feature>/components`, `modules/<feature>/hooks`.
- Components UI génériques dans `components/ui` (générés via shadcn cli).
- Imports absolus via `@/`.
- Commit messages Conventional Commits.
- Figma source of truth (lien à ajouter), tokens centralisés dans `styles/tokens.css`.
