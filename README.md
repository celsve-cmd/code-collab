# Code Collab

Et samarbeidsverktøy for kode og chat, bygget med **Vue 3 og TypeScript**.
Prosjektet utvikles underveis gjennom emne 3, så funksjonaliteten vokser uke for uke.

> 🚧 **Status:** under utvikling. Ting endrer seg, og ikke alt er ferdig.


## Dette virker nå

- **Forside og editor** med Vue Router: `/` og `/editor/:prosjektId?`, lazy loading og en 404-side
- **Rute-guard:** editoren er stengt til du har skrevet inn et navn. Guarden leser fra Pinia-storen
- **Kodeeditor med CodeMirror 6:** syntaksfarger for JavaScript, JSON og HTML, linjenummer og mørkt tema
- **Filtre (FileTree):** rekursiv komponent som åpner og lukker mapper og sender valgt fil til editoren
- **Live-telling** av tegn og ord i verktøylinjen
- **Assistent-chat** med stub-svar. Send-knappen låses mens assistenten «tenker»
- **Delt tilstand med Pinia:** navn og meldinger overlever navigasjon mellom sidene
- **Rene bladkomponenter:** komponentene tar props og sender events. Det er `EditorView` som kobler dem til storene
- **Tre-kolonne layout** med CSS grid som tilpasser seg mindre skjermer
- **Tester** med Vitest og Vue Test Utils for composables, komponenter, stores og guarden

## Teknologi

| Område | Verktøy |
| --- | --- |
| Rammeverk | Vue 3 (`<script setup>`) |
| Språk | TypeScript |
| Routing | Vue Router |
| Tilstand | Pinia |
| Editor | CodeMirror 6 (`vue-codemirror`) |
| Bygg og dev-server | Vite |
| Testing | Vitest, Vue Test Utils, jsdom |
| Kodekvalitet | oxlint, ESLint, vue-tsc |

## Kom i gang

Krever Node.js `^22.18.0` eller `>=24.12.0`.

```bash
git clone https://github.com/celsve-cmd/code-collab.git
cd code-collab
npm install
npm run dev
```

Appen kjører da på `http://localhost:5173`. Skriv et navn på forsiden og trykk **Start koding** for å komme inn i editoren.

## Kommandoer

| Kommando | Hva den gjør |
| --- | --- |
| `npm run dev` | Starter utviklingsserveren |
| `npm run build` | Typesjekker og bygger for produksjon |
| `npm run preview` | Forhåndsviser produksjonsbygget |
| `npm run test:unit` | Kjører testene med Vitest |
| `npm run type-check` | Typesjekker med vue-tsc |
| `npm run lint` | Kjører oxlint og ESLint |

## Prosjektstruktur

```text
src/
├── components/   # Bladkomponenter: header, footer, editor, filtre, chat, ...
├── composables/  # Gjenbrukbar logikk (useLocalStorage, useCharCount, ...)
├── stores/       # Pinia-stores: useUserStore, useMessageStore
├── views/        # Sider koblet til ruter: HomeView, EditorView, NotFoundView
├── router/       # Ruter, lazy loading, 404 og guard
├── types.ts      # Delte typer (Message, FileNode, ...)
└── __tests__/    # Enhetstester
dev-blog/         # Egen Nuxt-demo, se under
```

Ansvarsfordelingen er bevisst: **storene** eier tilstanden, **viewene** kobler storene til komponentene, og **bladkomponentene** viser props og sender events.

## Testing

```bash
npm run test:unit
```

Testene dekker blant annet `useCharCount` og `useLocalStorage` (ren `tryParse`-funksjon, uten nettleser), komponentene `AppHeader`, `AssistantPanel`, `EditorToolbar`, `ProjectBadge` og `FileTree`, begge storene og rute-guarden. Guard-testen bruker en memory-router, så den kjører uten nettleser.

## Dev Blog (Nuxt-demo)

I mappen `dev-blog/` ligger en liten Nuxt 4-demo som er laget for å sammenligne med Code Collab. Den bruker `@nuxt/content` til å lage en Markdown-blogg og viser forskjellen på SPA og serverrendret HTML. Code Collab forblir en Vue-SPA.

```bash
cd dev-blog
npm install
npm run dev
```

Demoen kjører på `http://localhost:3000`. Rot-lintingen i Code Collab ignorerer `dev-blog/`.

## Veien videre

Planen er åpen, og dette er ideer:

- [ ] Koble chatten mot et ekte API i stedet for stub-svar
- [ ] Hente filtreet fra et API i stedet for hardkodede data
- [ ] Lagre tilstand slik at den overlever refresh
- [ ] Flere tester for editoren og stores

## Om prosjektet

Skoleprosjekt der jeg lærer moderne frontend-utvikling steg for steg.
Ingen lisens er valgt ennå.