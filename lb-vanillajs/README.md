# LB Phone template: HTML and JavaScript

The simplest way to build an app: plain HTML, CSS and JavaScript, drawn with the phone's own components. There is nothing to install and nothing to build.

The template is the App Guide, a live tour of LB Phone's components and features with the code for each. See the [main README](../README.md#what-the-guide-covers) for what it covers.

<p align="center">
    <img src="ui/assets/screenshot-light.png" width="300" alt="The App Guide in the phone, light mode" />
    <img src="ui/assets/screenshot-dark.png" width="300" alt="The App Guide in the phone, dark mode" />
</p>

## Set up

1. Copy the folder into your server's `resources` folder.
2. `ensure` the resource, after `lb-phone`.
3. Install the app from the App Store on the phone, or set `Config.DefaultApp = true` in `config.lua`.

## Work on it in the game

Edit the files in `ui`, then close and reopen the app on the phone. Restart the resource only when you change Lua.

Opening `ui/index.html` in a browser shows a notice in a phone frame. The kit components need the phone, so the guide is only drawn in the game.

## Files

| File | What it does |
| --- | --- |
| `config.lua` | The app's identifier, name and description |
| `client/` | The Lua: adds the app, its widgets and live tray, and answers the page (see the [main README](../README.md#how-a-template-is-laid-out)) |
| `ui/index.html` | The page: one box the guide is drawn into, started when the phone sends `componentsLoaded` |
| `ui/script.js` | The whole guide: every page, its state and the page list |
| `ui/styles.css`, `ui/colors.css` | Layout, and colours for the browser notice |
| `ui/dev.js`, `ui/frame.css` | The phone frame shown in a browser |
| `ui/assets/` | The icon and the App Store screenshots |

## How the screen is built

Each page is a tree of kit components, drawn with `LBKit.mount`. `node(component, props, children)` describes one component:

```js
node('InsetGroup', undefined, [
    node('Row', { onClick: () => navigation.push('widgets') }, [
        node('Row.Content', undefined, [node('Row.Title', undefined, 'Widgets')]),
        node('Row.Trailing', undefined, [node('Row.Chevron')])
    ])
]);
```

A page in `script.js` has a title, an intro, its starting state and a `view` that returns its tree:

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

Props that take a React element, such as an icon or an avatar, are built with `LBKit.React.createElement`. The `element()` and `svg()` helpers at the top of `script.js` do that for you.
