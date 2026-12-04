# LB Phone template: React

Build your app in React with the phone's own components. Want types? Use [lb-reactts](../lb-reactts). New to React? Start with [lb-vanillajs](../lb-vanillajs).

<p align="center">
    <img src="ui/public/screenshot-light.png" width="300" alt="The React template in the phone, light mode" />
    <img src="ui/public/screenshot-dark.png" width="300" alt="The React template in the phone, dark mode" />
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
| `client.lua` | Adds the app and answers the page |
| `ui/src/App.jsx` | The Garage app and its Components tab |
| `ui/src/lb/react.js` | Gives you the phone's React inside the phone, and the bundled one in a browser |
| `ui/src/index.jsx` | Waits for the phone, then starts the app |
| `ui/public/` | The icon and the App Store screenshots |

## How it fits together

- `client.lua` adds the app with `AddCustomApp`, answers the page's NUI callbacks (`getCars`, `findCar`, `drawNotification`) and sends the updated cars with `SendCustomAppMessage` when you type `/refuel`.
- The page waits for the phone's `componentsLoaded` message before it starts, so the kit and the phone helpers are there when `App.jsx` first renders.
- Light and dark mode follow the phone: the app reads `getSettings()` and listens to `onSettingsChange`, then sets `data-theme` on the page.

See the [main README](../README.md#phone-components) for what each phone component row calls.

## Use a kit component

```jsx
const { InsetGroup, Row, Toggle } = window.LBKit;

<InsetGroup>
    <Row>
        <Row.Content>
            <Row.Title>Airplane Mode</Row.Title>
        </Row.Content>
        <Row.Trailing>
            <Toggle checked={airplane} onChange={() => setAirplane((value) => !value)} />
        </Row.Trailing>
    </Row>
</InsetGroup>
```

Import `React`, `useState` and the other hooks from `./lb/react`, not from `react`. The kit components run on the phone's React, and two copies of React on one page break hooks.
