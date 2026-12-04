# LB Phone template: HTML and JavaScript

The simplest way to build an app: plain HTML, CSS and JavaScript, drawn with the phone's own components. There is nothing to install and nothing to build.

<p align="center">
    <img src="ui/assets/screenshot-light.png" width="300" alt="The HTML template in the phone, light mode" />
    <img src="ui/assets/screenshot-dark.png" width="300" alt="The HTML template in the phone, dark mode" />
</p>

## Set up

1. Copy the folder into your server's `resources` folder.
2. `ensure` the resource, after `lb-phone`.

## Work on it in the game

Edit the files in `ui`, then close and reopen the app on the phone. Restart the resource only when you change Lua.

Opening `ui/index.html` in a browser shows the page in a phone frame, which helps with layout. The kit components need the phone, so they are only drawn in the game.

## Files

| File | What it does |
| --- | --- |
| `client.lua` | Adds the app and answers the page |
| `ui/index.html` | The page: one box the app is drawn into |
| `ui/script.js` | The Garage app and its Components tab, built with `LBKit.mount` |
| `ui/styles.css`, `ui/colors.css` | Layout and the light and dark colours |
| `ui/dev.js`, `ui/frame.css` | The phone frame shown in a browser |
| `ui/assets/` | The icon and the App Store screenshots |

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

## How it fits together

- `client.lua` adds the app with `AddCustomApp`, answers the page's NUI callbacks (`getCars`, `findCar`, `drawNotification`) and sends the updated cars with `SendCustomAppMessage` when you type `/refuel`.
- `index.html` loads `script.js` when the phone sends `componentsLoaded`, so the kit and the phone helpers are ready.

See the [main README](../README.md#phone-components) for what each phone component row calls.
