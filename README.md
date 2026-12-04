# LB Phone app templates

Starting points for your own [LB Phone](https://lbscripts.com/) apps, for LB Phone 3.0. Pick the language you know, copy the folder into your server's resources and start building.

<p align="center">
    <img src=".github/images/garage.png" width="260" alt="The Garage app: a search field, a list of four cars and a low on fuel group" />
    <img src=".github/images/car.png" width="260" alt="A car opened in a sheet with its plate, fuel, a lock toggle and actions" />
    <img src=".github/images/components.png" width="260" alt="The Components tab with controls, buttons and the list of phone components" />
</p>

## Templates

| Template | For | Build step |
| --- | --- | --- |
| [lb-vanillajs](./lb-vanillajs) | Plain HTML, CSS and JavaScript | None |
| [lb-reactjs](./lb-reactjs) | React | Vite |
| [lb-reactts](./lb-reactts) | React with TypeScript, fully typed | Vite |
| [lb-vuejs](./lb-vuejs) | Vue 3 (thanks to @RedrumRP) | Vite |

New to web development? Start with **lb-vanillajs**: there is nothing to install or build.

All four build the same app, Garage, so you can compare them side by side. It has two tabs:

- **Garage**, a small real app: search your cars, open one in a sheet, lock it, find it on the map, share its keys with a contact, take a photo of it, paint or rename it, or sell it. Each of those uses a kit component or a phone component the way a real app would.
- **Components**, a place to try everything on its own: a toggle, a slider, a choice list, the four button styles, a sheet, an action sheet, every phone component (pop-ups, context menu, camera, gallery, contact, colour, emoji, GIF and song pickers) and both kinds of notification.

It also shows Lua and the page talking both ways: the page asks `client.lua` for the cars (`getCars`) and to set a waypoint (`findCar`), and `/refuel` in the game sends the new list back with `SendCustomAppMessage`, which the page hears with `useNuiEvent`.

## Install

1. Copy a template folder into your server's `resources` folder.
2. For lb-reactjs, lb-reactts and lb-vuejs, build the page once (see the template's README).
3. Add `ensure <folder name>` to your `server.cfg`, after `ensure lb-phone`.
4. Open the phone: the app is on the home screen, or in the App Store if `defaultApp` is false.

## The UI kit

LB Phone 3.0 gives every custom app its own components, so your app looks and feels like the built-in ones with no CSS of your own. The phone loads the kit into your page; there is nothing to install.

- **HTML and Vue** use the components as tags, such as `<lb-row>` and `<lb-toggle>`. Lists you build in code go through `LBKit.mount(element, tree)`.
- **React** takes them from `window.LBKit` and uses them as JSX, such as `<Row>` and `<Toggle>`. The app runs on the phone's own React.
- **TypeScript** gets full types for every component in `ui/src/lb/lbkit.d.ts`, and for the phone helpers in `ui/src/components.d.ts`.

The kit only exists inside the phone. In a plain browser each template shows a short notice instead.

## Phone components

Every row under Phone components calls one function the phone gives your page:

| Row | What it opens | Call |
| --- | --- | --- |
| Pop-up | A pop-up with two buttons | `components.setPopUp({ title, description, buttons })` |
| Pop-up with a text field | A pop-up that asks for text | `components.setPopUp({ ..., input: { placeholder, onChange } })` |
| Context menu | A menu of actions | `components.setContextMenu({ title, buttons })` |
| Camera | The phone camera, then the photo full screen | `useCamera(cb, options)` and `components.setFullscreenImage(url)` |
| Gallery | The gallery picker | `components.setGallery({ onSelect })` |
| Contact picker | The contact list | `components.setContactSelector({ onSelect })` |
| Colour picker | The colour picker | `components.setColorPicker({ onClose })` |
| Emoji picker | The emoji keyboard | `components.setEmojiPickerVisible({ onSelect })` |
| GIF picker | The GIF search | `components.setGifPickerVisible({ onSelect })` |
| Song picker | The music library | `components.setMusicSelector({ onSelect })` |
| Send phone notification | A banner from your app | `sendNotification({ title, content })` |
| Draw GTA notification | A game notification, through Lua | `fetchNui('drawNotification', { message })` |

`components`, `useCamera`, `sendNotification`, `fetchNui`, `useNuiEvent`, `getSettings`, `onSettingsChange`, `setApp`, `formatPhoneNumber`, `resourceName` and `appIdentifier` are all globals the phone adds to your page. In React and TypeScript they are on `window` too.

## Documentation

The full reference for custom apps, every export and every component is at [docs.lbscripts.com](https://docs.lbscripts.com/phone/custom-apps/).
