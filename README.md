# LB Phone app templates

Starting points for your own [LB Phone](https://lbscripts.com/) apps, for LB Phone 3.0. Each template is a working app, the **App Guide**: a live tour of what a custom app can do, with the code for each feature on the same page. Pick the language you know, copy the folder into your server's resources, try the guide in the game, then make it your own.

<p align="center">
    <img src=".github/images/home.png" width="260" alt="The App Guide home page: a search field and topics grouped under UI kit, Phone components, Phone features and Lua" />
    <img src=".github/images/live-tray.png" width="260" alt="The Live tray page with a delivery tray over the status bar, its progress and the Lua that shows it" />
    <img src=".github/images/people.png" width="260" alt="The People and media page in dark mode with avatars, action buttons, cards and an image gallery" />
</p>

## Templates

| Template | For | Build step |
| --- | --- | --- |
| [lb-vanillajs](./lb-vanillajs) | Plain HTML, CSS and JavaScript | None |
| [lb-reactjs](./lb-reactjs) | React | Vite |
| [lb-reactts](./lb-reactts) | React with TypeScript, fully typed | Vite |
| [lb-vuejs](./lb-vuejs) | Vue 3 (thanks to @RedrumRP) | Vite |

New to web development? Start with **lb-vanillajs**: there is nothing to install or build.

All four build the same guide with the same Lua, so you can compare them side by side.

## What the guide covers

Every page has a live demo you can try on the phone and the code behind it.

| Group | Pages |
| --- | --- |
| UI kit | Rows and lists, Controls, Buttons and sheets, Navigation, Chat, People and media |
| Phone components | Pop-ups and menus, Pickers, Camera, Contact card and calls |
| Phone features | Notifications, Live tray, Widgets, Sharing and AirShare, Open other apps, Launch data, Settings and theme |
| Lua and the page | Calling Lua, Messages from Lua |

A few things to try once it is running:

- **Widgets**: hold the home screen, tap **+** and add the app's Counter, To-do and In the game widgets. Change them from the Widgets page, or press their buttons on the home screen.
- **Live tray**: tap **Show** on the Live tray page. A delivery appears over the status bar and moves on its own. Tap it to open it, or swipe it away.
- **AirShare**: on the Sharing page, share a guide page and pick a phone nearby. That phone opens the app on the same page.
- **Messages from Lua**: type `/appguide hello` in the game chat while the Messages from Lua page is open.

## Install

1. Copy a template folder into your server's `resources` folder.
2. For lb-reactjs, lb-reactts and lb-vuejs, build the page once (see the template's README).
3. Add `ensure <folder name>` to your `server.cfg`, after `ensure lb-phone`.
4. Open the phone. lb-reactts is on the home screen; the others are in the App Store, because `Config.DefaultApp` is `false`.

## How a template is laid out

The Lua is the same in every template:

| File | What it does |
| --- | --- |
| `config.lua` | The app's identifier, name, description, developer, and where its icon and screenshots are |
| `client/client.lua` | Adds the app with `AddCustomApp`: its page, icon, screenshots, what it accepts from Share, and its widgets |
| `client/widgets.lua` | The three widgets, and the callbacks that change them (`SetCustomWidget`, `UpdateCustomWidget`) |
| `client/livetray.lua` | The delivery tray (`ShowLiveTray`, `UpdateLiveTray`, `RemoveLiveTray`) |
| `client/guide.lua` | The other callbacks: notifications, `ping`, `replyLater`, `OpenApp` and the `/appguide` command |
| `client/functions.lua` | `SendAppMessage(action, data)`, which sends data to the page with `SendCustomAppMessage` |

The page is in `ui`. Each template's README lists its files.

## The UI kit

LB Phone 3.0 gives every custom app its own components, so your app looks and feels like the built-in ones with no CSS of your own. The phone loads the kit into your page; there is nothing to install.

- **React** takes the components from `window.LBKit` and uses them as JSX, such as `<Row>` and `<Toggle>`. The app runs on the phone's own React, and moves between pages with the kit's `createNavigation` and `<Pages>`.
- **HTML and Vue** describe the screen as a tree, such as `node('Row', { onClick }, [...])`, and draw it with `LBKit.mount(element, tree)`. Every change redraws the tree with `update`. They keep their own list of open pages.
- **TypeScript** gets full types for every component in `ui/src/lb/lbkit.d.ts`, and for the phone helpers in `ui/src/components.d.ts` and `ui/src/lb/lbphone-api.d.ts`.

The kit only exists inside the phone. In a plain browser each template shows a short notice instead.

## Phone helpers

The phone adds these globals to your page. In React and TypeScript they are on `window` too.

| Global | What it does |
| --- | --- |
| `fetchNui(callback, data)` | Calls a `RegisterNUICallback` in your Lua and waits for its answer |
| `components` | The phone's pop-ups, menus and pickers: `setPopUp`, `setContextMenu`, `setGallery`, `setContactSelector`, `setColorPicker`, `setEmojiPickerVisible`, `setGifPickerVisible`, `setMusicSelector`, `setFullscreenImage`, `setStatusBarTone`, `setHomeIndicatorVisible` |
| `useCamera(cb, options)` | Opens the camera and gives you a link to the photo or video |
| `sendNotification({ title, content })` | Sends a notification from your app |
| `createCall({ number })`, `setContactModal(number)` | Calls a number, or opens a contact card |
| `setApp(name or { name, data })` | Opens another app, or a compose screen in Messages, Mail, Birdy or InstaPic |
| `Share({ type, data, preview })` | Opens the share sheet, with AirShare to phones nearby |
| `OnLaunch(cb)` | Gives you the data your app was opened with: a widget, a share or `OpenApp` |
| `getSettings()`, `onSettingsChange(cb)` | The player's phone settings: theme, language, name and more |
| `formatPhoneNumber`, `resourceName`, `appIdentifier` | Small helpers and your app's names |

## Make it your own

1. In `config.lua`, give the app its own `Identifier` and `Name`.
2. Delete the guide pages you do not need, and the Lua callbacks they use. Each page only uses its own callbacks.
3. Remove `widgets` or `share` from `AddCustomApp` in `client/client.lua` if your app has none.
4. Replace the icon and the two screenshots next to it.

## Documentation

The full reference for custom apps, every export and every component is at [docs.lbscripts.com](https://docs.lbscripts.com/phone/custom-apps/).
