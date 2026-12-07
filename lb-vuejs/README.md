# LB Phone template: Vue

Build your app in Vue 3, drawn with the phone's own components. Thanks to @RedrumRP for the first version.

The template is the App Guide, a live tour of LB Phone's components and features with the code for each. See the [main README](../README.md#what-the-guide-covers) for what it covers.

<p align="center">
    <img src="ui/public/screenshot-light.png" width="300" alt="The App Guide in the phone, light mode" />
    <img src="ui/public/screenshot-dark.png" width="300" alt="The App Guide in the phone, dark mode" />
</p>

## Set up

1. Install [Node.js](https://nodejs.org/) 18 or newer.
2. Open a terminal in the `ui` folder and run `npm install`.
3. Run `npm run build`. The page is written to `ui/dist`, which the resource loads.
4. `ensure` the resource, after `lb-phone`.
5. Install the app from the App Store on the phone, or set `Config.DefaultApp = true` in `config.lua`.

## Work on it in the game

The UI kit is only given to pages the phone loads from your resource, so test in the game, not on a dev server.

1. Run `npm run watch` in the `ui` folder. Every save rebuilds `ui/dist`.
2. Close and reopen the app on the phone to load the new build. Restart the resource only when you change Lua.

`npm run dev` opens the page on `http://localhost:3000` in a phone frame, with a notice in place of the guide, because the kit needs the phone.

## Files

| File | What it does |
| --- | --- |
| `config.lua` | The app's identifier, name and description |
| `client/` | The Lua: adds the app, its widgets and live tray, and answers the page (see the [main README](../README.md#how-a-template-is-laid-out)) |
| `ui/src/index.js` | Waits for the phone and the kit, then mounts the Vue app |
| `ui/src/App.vue` | Gives the guide a box to draw into, or shows the notice in a browser |
| `ui/src/guide.js` | The whole guide: every page, its state and the page list, drawn with `LBKit.mount` |
| `ui/src/AppProvider.vue`, `ui/src/components/Frame.vue` | The phone frame shown in a browser |
| `ui/src/index.css` | Layout for the guide's pages |
| `ui/public/` | The icon and the App Store screenshots |

## How the screen is built

The kit components are React components, so Vue hands them a box and `guide.js` draws into it with `LBKit.mount`. Each page is a tree, and `node(component, props, children)` describes one component:

```js
node('InsetGroup', undefined, [
    node('Row', { onClick: () => navigation.push('widgets') }, [
        node('Row.Content', undefined, [node('Row.Title', undefined, 'Widgets')]),
        node('Row.Trailing', undefined, [node('Row.Chevron')])
    ])
]);
```

A page in `guide.js` has a title, an intro, its starting state and a `view` that returns its tree:

```js
counter: {
    title: 'Counter',
    start: () => ({ count: 0 }),
    view: ({ state, set }) => [
        node('Button', { variant: 'filled', onClick: () => set({ count: state.count + 1 }) }, `Tapped ${state.count} times`)
    ]
}
```

`set(...)` changes the page's state and redraws it with `update`. `navigation.push('counter')` opens the page, and the back button in its `NavBar` closes it. A page can also load data from Lua when it opens (`enter`) and listen for messages Lua sends it (`messages`); the Widgets and Live tray pages do both.

Use Vue for the parts of your app that are your own HTML, and the kit for everything that should look like the phone.
