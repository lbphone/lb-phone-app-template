# LB Phone template: Vue

Build your app in Vue 3 drawn with the phone's own components. Thanks to @RedrumRP for the first version.

<p align="center">
    <img src="ui/public/screenshot-light.png" width="300" alt="The Vue template in the phone, light mode" />
    <img src="ui/public/screenshot-dark.png" width="300" alt="The Vue template in the phone, dark mode" />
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
| `ui/src/App.vue` | Mounts the app into the page |
| `ui/src/garage.js` | The Garage app and its Components tab, built with `LBKit.mount` |
| `ui/src/AppProvider.vue` | Follows the phone's light and dark mode, and draws a phone frame in a browser |
| `ui/src/index.js` | Waits for the phone and the kit, then mounts the app |
| `ui/public/` | The icon and the App Store screenshots |

## How it fits together

- `client.lua` adds the app with `AddCustomApp`, answers the page's NUI callbacks (`getCars`, `findCar`, `drawNotification`) and sends the updated cars with `SendCustomAppMessage` when you type `/refuel`.
- The page waits for the phone's `componentsLoaded` message before it starts, so the kit and the phone helpers are there when `App.vue` first renders.
- Light and dark mode follow the phone: the app reads `getSettings()` and listens to `onSettingsChange`, then sets `data-theme` on the page.

See the [main README](../README.md#phone-components) for what each phone component row calls.

## How the screen is built

The whole app is one tree of kit components, drawn with `LBKit.mount`:

```js
const carRow = (car) =>
    node('Row', { onClick: () => set({ openPlate: car.plate }) }, [
        node('RowLeading', undefined, [node('IconTile', { icon: carIcon(), color: car.color })]),
        node('RowContent', undefined, [text('RowTitle', car.name), text('RowSubtitle', `${car.plate} · ${car.location}`)]),
        node('RowTrailing', undefined, [text('RowValue', car.locked ? 'Locked' : 'Open'), node('RowChevron')])
    ]);
```

Every change goes through `set(...)`, which updates the state and redraws the tree with `mounted.update(tree())`. Kit components only, so styling comes from the phone, light and dark included.
