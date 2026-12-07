# LB Phone template: React TypeScript

React with TypeScript: every kit component and every phone helper is typed, so your editor completes props and catches mistakes. New to React? Start with [lb-vanillajs](../lb-vanillajs).

The template is the App Guide, a live tour of LB Phone’s components and features with the code for each. See the [main README](../README.md#what-the-guide-covers) for what it covers.

<p align="center">
    <img src="ui/public/screenshot-light.png" width="300" alt="The App Guide in the phone, light mode" />
    <img src="ui/public/screenshot-dark.png" width="300" alt="The App Guide in the phone, dark mode" />
</p>

## Set up

1. Install [Node.js](https://nodejs.org/) 18 or newer.
2. Open a terminal in the `ui` folder and run `npm install`.
3. Run `npm run build`. The page is written to `ui/dist`, which the resource loads.
4. `ensure` the resource, after `lb-phone`.

## Work on it in the game

The UI kit is only given to pages the phone loads from your resource, so test in the game, not on a dev server.

1. Run `npm run watch` in the `ui` folder. Every save rebuilds `ui/dist`.
2. Close and reopen the app on the phone to load the new build. Restart the resource only when you change Lua.

`npm run dev` opens the page on `http://localhost:3000` in a phone frame, with a notice in place of the guide, because the kit needs the phone.

## Files

| File | What it does |
| --- | --- |
| `config.lua` | The app’s identifier, name and description |
| `client/` | The Lua: adds the app, its widgets and live tray, and answers the page (see the [main README](../README.md#how-a-template-is-laid-out)) |
| `ui/src/index.tsx` | Waits for the phone’s `componentsLoaded` message, then starts the app |
| `ui/src/App.tsx` | Creates the navigation, opens the right page from launch data, and follows the phone’s theme and text size |
| `ui/src/guide/routes.ts` | Every page of the guide, by name |
| `ui/src/guide/catalog.tsx` | The topics on the home page: title, colour, icon and group |
| `ui/src/guide/pages/` | The pages, one file per group: `Kit`, `PhoneComponents`, `Features`, `Sharing` and `Lua` |
| `ui/src/guide/Topic.tsx` | The page layout and the small pieces every page uses: `Topic`, `Section`, `ActionRow`, `InfoRow` and `Code` |
| `ui/src/guide/hooks.ts` | `useLua`, `useLuaMessage`, `useSettings` and the launch history |
| `ui/src/lb/react.ts` | Gives you the phone’s React inside the phone, and the bundled one in a browser |
| `ui/src/lb/lbkit.d.ts` | Types for every kit component, shipped by the phone |
| `ui/src/lb/lbphone-api.d.ts` | Types for `Share`, `OnLaunch` and the launch data, shipped by the phone |
| `ui/src/components.d.ts` | Types for the other phone helpers: `components`, `useCamera`, `sendNotification` and more |
| `ui/public/` | The icon and the App Store screenshots |

## Add a page

A page is a component. Write it in `ui/src/guide/pages/`, using the kit from `window.LBKit`:

```tsx
import React, { useState } from '../lb/react';
import { Section, Topic, InfoRow } from '../Topic';

export function CounterPage() {
    const { Button } = window.LBKit;
    const [count, setCount] = useState(0);

    return (
        <Topic title="Counter" intro="A page of your own.">
            <Section title="Count">
                <InfoRow title="Taps" value={count} />
            </Section>
            <Button variant="filled" onClick={() => setCount(count + 1)}>
                Tap
            </Button>
        </Topic>
    );
}
```

Then add it to `routes.ts` as `counter: CounterPage`, and open it from anywhere with `useNavigation().push('counter')`. The back button in its navigation bar comes with `Pages`, and `pop()` and `reset('home')` move back. To list it on the home page, add it to `topics` in `catalog.tsx`.

Import `React`, `useState` and the other hooks from `./lb/react`, not from `react`. The kit components run on the phone’s React, and two copies of React on one page break hooks.

## Talk to Lua

`useLua('widgets:get', initial)` asks a Lua callback for data when the page opens, and `useLuaMessage('widgetsUpdated', cb)` hears what Lua sends later with `SendAppMessage`. The Widgets and Live tray pages use both.

`lbkit.d.ts` and `lbphone-api.d.ts` come from the phone. When you update LB Phone, copy the new ones from `lb-phone/ui/lbkit/` over them (`lbphone-components.d.ts` becomes `lbkit.d.ts`).

Ask Lua for data with a type for the answer:

```ts
const pong = await fetchNui<{ name: string; street: string }>('ping');
```
