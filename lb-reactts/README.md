# LB Phone template: React TypeScript

React with TypeScript: every kit component and every phone helper is typed, so your editor completes props and catches mistakes. New to React? Start with [lb-vanillajs](../lb-vanillajs).

<p align="center">
    <img src="ui/public/screenshot-light.png" width="300" alt="The React TypeScript template in the phone, light mode" />
    <img src="ui/public/screenshot-dark.png" width="300" alt="The React TypeScript template in the phone, dark mode" />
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

`npm run dev` still opens the page on `http://localhost:3000` in a phone frame, which helps with layout. The kit components show a notice there, because they need the phone.

## Files

| File | What it does |
| --- | --- |
| `config.lua` | The app's identifier, name, description and developer |
| `client/client.lua` | Adds the app and answers the page |
| `ui/src/App.tsx` | The Garage app and its Components tab |
| `ui/src/lb/lbkit.d.ts` | Types for every kit component, shipped by the phone |
| `ui/src/components.d.ts` | Types for the phone helpers: `components`, `useCamera`, `sendNotification` and more |
| `ui/src/lb/react.ts` | Gives you the phone's React inside the phone, and the bundled one in a browser |
| `ui/src/index.tsx` | Waits for the phone, then starts the app |
| `ui/public/` | The icon and the App Store screenshots |

## How it fits together

- `client.lua` adds the app with `AddCustomApp`, answers the page's NUI callbacks (`getCars`, `findCar`, `drawNotification`) and sends the updated cars with `SendCustomAppMessage` when you type `/refuel`.
- The page waits for the phone's `componentsLoaded` message before it starts, so the kit and the phone helpers are there when `App.tsx` first renders.
- Light and dark mode follow the phone: the app reads `getSettings()` and listens to `onSettingsChange`, then sets `data-theme` on the page.

See the [main README](../README.md#phone-components) for what each phone component row calls.

## Use a kit component

```tsx
const kit = window.LBKit!;
const { InsetGroup, Row, IconTile } = kit;

<InsetGroup>
    {cars.map((car) => (
        <Row key={car.plate} onClick={() => setOpenPlate(car.plate)}>
            <Row.Leading>
                <IconTile icon={<CarIcon />} color={car.color} />
            </Row.Leading>
            <Row.Content>
                <Row.Title>{car.name}</Row.Title>
                <Row.Subtitle>{car.location}</Row.Subtitle>
            </Row.Content>
            <Row.Trailing>
                <Row.Chevron />
            </Row.Trailing>
        </Row>
    ))}
</InsetGroup>
```

Import `React`, `useState` and the other hooks from `./lb/react`, not from `react`. The kit components run on the phone's React, and two copies of React on one page break hooks.

`lbkit.d.ts` is the phone's own `lbphone-components.d.ts`. When you update LB Phone, copy the new one from `lb-phone/ui/lbkit/` over it.

Ask Lua for data with a type for the answer:

```ts
const cars = await fetchNui<Car[]>('getCars');
```
