const paints = ['blue', 'orange', 'green', 'red', 'purple', 'grey'];

const state = {
    view: 'garage',
    cars: [],
    search: '',
    openPlate: null,
    airplane: false,
    volume: 60,
    plan: 'weekly',
    notification: 'Hello from my app!',
    sheetOpen: false,
    actionsOpen: false
};

let mounted;

const set = (update) => {
    Object.assign(state, update);
    render();
};

const changeCar = (plate, update) => set({ cars: state.cars.map((car) => (car.plate === plate ? { ...car, ...update } : car)) });

const node = (component, props, children) => ({ component, props, children });

const carIcon = () => {
    const { createElement } = LBKit.React;
    const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

    return createElement(
        'svg',
        { viewBox: '0 0 24 24', 'aria-hidden': true, ...line },
        createElement('path', { d: 'M3 16v-3l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v3a1 1 0 0 1-1 1h-1M3 16a1 1 0 0 0 1 1h1M9 17h6M3 13h18' }),
        createElement('circle', { cx: 7, cy: 17, r: 2 }),
        createElement('circle', { cx: 17, cy: 17, r: 2 })
    );
};
const text = (component, value) => node(component, undefined, value);

const show = (title, description) => components.setPopUp({ title, description, buttons: [{ title: 'OK', bold: true }] });

const actionRow = (title, onClick) =>
    node('Row', { onClick }, [node('RowContent', undefined, [text('RowTitle', title)]), node('RowTrailing', undefined, [node('RowChevron')])]);

const valueRow = (title, value, props) =>
    node('Row', props, [node('RowContent', undefined, [text('RowTitle', title)]), node('RowTrailing', undefined, [text('RowValue', value)])]);

const carRow = (car) =>
    node('Row', { onClick: () => set({ openPlate: car.plate }) }, [
        node('RowLeading', undefined, [node('IconTile', { icon: carIcon(), color: car.color })]),
        node('RowContent', undefined, [text('RowTitle', car.name), text('RowSubtitle', `${car.plate} · ${car.location}`)]),
        node('RowTrailing', undefined, [text('RowValue', car.locked ? 'Locked' : 'Open'), node('RowChevron')])
    ]);

const findCar = async (car) => {
    await fetchNui('findCar', { plate: car.plate });
    sendNotification({ title: car.name, content: `Waypoint set to ${car.location}` });
};

const shareKeys = (car) =>
    components.setContactSelector({
        onSelect: (contact) =>
            sendNotification({ title: 'Keys shared', content: `${contact.name ?? formatPhoneNumber(contact.number)} can now drive your ${car.name}` })
    });

const takePhoto = (car) =>
    useCamera((url) => changeCar(car.plate, { photo: url }), {
        default: { type: 'Photo', camera: 'rear' },
        permissions: { takePhoto: true, flipCamera: true, toggleFlash: true }
    });

const paint = (car) =>
    components.setContextMenu({
        title: 'Paint',
        buttons: paints.map((color) => ({ title: color[0].toUpperCase() + color.slice(1), cb: () => changeCar(car.plate, { color }) }))
    });

const rename = (car) => {
    let name = car.name;

    components.setPopUp({
        title: 'Rename car',
        input: { placeholder: car.name, minCharacters: 1, maxCharacters: 24, onChange: (value) => (name = value) },
        buttons: [{ title: 'Cancel' }, { title: 'Save', bold: true, cb: () => changeCar(car.plate, { name }) }]
    });
};

const sell = (car) =>
    components.setPopUp({
        title: `Sell your ${car.name}?`,
        description: 'It leaves your garage for good.',
        buttons: [
            { title: 'Keep it' },
            { title: 'Sell', color: 'red', bold: true, cb: () => set({ openPlate: null, cars: state.cars.filter((entry) => entry.plate !== car.plate) }) }
        ]
    });

const showMore = (car) =>
    components.setContextMenu({
        title: car.name,
        buttons: [
            ...(car.photo ? [{ title: 'See the photo', cb: () => components.setFullscreenImage(car.photo) }] : []),
            { title: car.photo ? 'New photo' : 'Take a photo', cb: () => takePhoto(car) },
            { title: 'Paint', cb: () => paint(car) },
            { title: 'Rename', cb: () => rename(car) },
            { title: 'Sell car', color: 'red', cb: () => sell(car) }
        ]
    });

const carSheet = (car) =>
    node('Sheet', { open: true, onClose: () => set({ openPlate: null }) }, [
        node('Text', { variant: 'navTitle' }, car.name),
        node('InsetGroup', undefined, [
            node('Row', undefined, [
                node('RowLeading', undefined, [node('IconTile', { icon: carIcon(), color: car.color })]),
                node('RowContent', undefined, [text('RowTitle', car.plate), text('RowSubtitle', car.location)]),
                node('RowTrailing', undefined, [text('RowValue', `Fuel ${car.fuel}%`)])
            ]),
            node('Row', undefined, [
                node('RowContent', undefined, [text('RowTitle', 'Locked')]),
                node('RowTrailing', undefined, [node('Toggle', { checked: car.locked, onChange: () => changeCar(car.plate, { locked: !car.locked }) })])
            ])
        ]),
        node('InsetGroup', undefined, [
            actionRow('Find on the map', () => findCar(car)),
            actionRow('Share keys', () => shareKeys(car)),
            actionRow('More', () => showMore(car))
        ])
    ]);

const garage = () => {
    const shown = state.cars.filter((car) => `${car.name} ${car.plate} ${car.location}`.toLowerCase().includes(state.search.toLowerCase()));
    const lowOnFuel = state.cars.filter((car) => car.fuel < 25);
    const openCar = state.cars.find((car) => car.plate === state.openPlate);

    return [
        node('SearchField', { placeholder: 'Search your cars', onChange: (event) => set({ search: event.target.value }) }),
        node('GroupHeader', undefined, shown.length === 1 ? '1 car' : `${shown.length} cars`),
        node('InsetGroup', undefined, shown.length ? shown.map(carRow) : [valueRow('No cars match', '')]),
        node('GroupHeader', undefined, 'Low on fuel'),
        node(
            'InsetGroup',
            undefined,
            lowOnFuel.length
                ? lowOnFuel.map((car) => valueRow(car.name, `${car.fuel}%`, { onClick: () => set({ openPlate: car.plate }) }))
                : [valueRow('Every car has fuel', '')]
        ),
        node('Text', { variant: 'description', tone: 'secondary' }, 'Type /refuel in the game to fill every tank. The list updates as soon as Lua sends it.'),
        openCar ? carSheet(openCar) : null
    ];
};

const showPopUp = () =>
    components.setPopUp({
        title: 'Save changes?',
        description: 'Your edits are kept on this phone.',
        buttons: [{ title: 'Cancel' }, { title: 'Save', bold: true, cb: () => show('Saved') }]
    });

const showInputPopUp = () => {
    let name = '';

    components.setPopUp({
        title: 'New folder',
        description: 'Give the folder a name.',
        input: { placeholder: 'Name', minCharacters: 1, maxCharacters: 24, onChange: (value) => (name = value) },
        buttons: [{ title: 'Cancel' }, { title: 'Create', bold: true, cb: () => show('Folder created', name) }]
    });
};

const showContextMenu = () =>
    components.setContextMenu({
        title: 'Photo',
        buttons: [
            { title: 'Share', cb: () => show('Shared') },
            { title: 'Duplicate', cb: () => show('Duplicated') },
            { title: 'Delete', color: 'red', cb: () => show('Deleted') }
        ]
    });

const openCamera = () =>
    useCamera((url) => components.setFullscreenImage(url), {
        default: { type: 'Photo', camera: 'rear' },
        permissions: { takePhoto: true, flipCamera: true, toggleFlash: true }
    });

const pickFromGallery = () =>
    components.setGallery({
        includeImages: true,
        onSelect: (data) => {
            const photo = Array.isArray(data) ? data[0] : data;

            if (photo?.src) components.setFullscreenImage(photo.src);
        }
    });

const pickContact = () => components.setContactSelector({ onSelect: (contact) => show(contact.name ?? 'Contact', formatPhoneNumber(contact.number)) });
const pickColor = () => components.setColorPicker({ defaultColor: '#0a84ff', onClose: (color) => show('Colour picked', color) });
const pickEmoji = () => components.setEmojiPickerVisible({ onSelect: (emoji) => show('Emoji picked', emoji?.emoji) });
const pickGif = () => components.setGifPickerVisible({ onSelect: (gif) => components.setFullscreenImage(gif) });
const pickSong = () => components.setMusicSelector({ onSelect: (song) => show(song.title, song.artist) });

const componentsView = () => [
    node('GroupHeader', undefined, 'Controls'),
    node('InsetGroup', undefined, [
        node('Row', undefined, [
            node('RowContent', undefined, [text('RowTitle', 'Airplane Mode')]),
            node('RowTrailing', undefined, [node('Toggle', { checked: state.airplane, onChange: () => set({ airplane: !state.airplane }) })])
        ]),
        valueRow('Volume', `${state.volume}%`),
        node('Slider', { min: 0, max: 100, step: 1, value: state.volume, onChange: (volume) => set({ volume }) })
    ]),
    node('GroupHeader', undefined, 'Choice'),
    node('InsetGroup', undefined, [
        node('Selectable', { title: 'Weekly', description: 'Billed every week', selected: state.plan === 'weekly', onSelect: () => set({ plan: 'weekly' }) }),
        node('Selectable', {
            title: 'Monthly',
            description: 'Billed every month',
            selected: state.plan === 'monthly',
            onSelect: () => set({ plan: 'monthly' })
        })
    ]),
    node('GroupHeader', undefined, 'Buttons'),
    node('InsetGroup', undefined, [
        node('Button', { variant: 'filled', fullWidth: true, onClick: () => set({ sheetOpen: true }) }, 'Sheet'),
        node('Button', { variant: 'gray', fullWidth: true, onClick: () => set({ actionsOpen: true }) }, 'Action sheet'),
        node('Button', { variant: 'plain', fullWidth: true, onClick: () => setApp('Settings') }, 'Open Settings'),
        node(
            'Button',
            { variant: 'destructive', fullWidth: true, onClick: () => show('Destructive', 'Use it for actions that delete something.') },
            'Destructive'
        )
    ]),
    node('GroupHeader', undefined, 'Phone components'),
    node('InsetGroup', undefined, [
        actionRow('Pop-up', showPopUp),
        actionRow('Pop-up with a text field', showInputPopUp),
        actionRow('Context menu', showContextMenu),
        actionRow('Camera', openCamera),
        actionRow('Gallery', pickFromGallery),
        actionRow('Contact picker', pickContact),
        actionRow('Colour picker', pickColor),
        actionRow('Emoji picker', pickEmoji),
        actionRow('GIF picker', pickGif),
        actionRow('Song picker', pickSong)
    ]),
    node('GroupHeader', undefined, 'Notifications'),
    node('InsetGroup', undefined, [
        node('Field', { value: state.notification, placeholder: 'Notification text', onChange: (event) => set({ notification: event.target.value }) }),
        actionRow('Send phone notification', () => sendNotification({ title: 'Garage', content: state.notification || 'Hello!' })),
        actionRow('Draw GTA notification', () => fetchNui('drawNotification', { message: state.notification }))
    ]),
    node('Sheet', { open: state.sheetOpen, onClose: () => set({ sheetOpen: false }) }, [
        node('GroupHeader', undefined, 'A sheet'),
        node('InsetGroup', undefined, [
            node('Row', undefined, [
                node('RowContent', undefined, [text('RowTitle', 'Put any component in here'), text('RowSubtitle', 'Swipe down or tap Done to close it')])
            ])
        ]),
        node('InsetGroup', undefined, [node('Button', { variant: 'filled', fullWidth: true, onClick: () => set({ sheetOpen: false }) }, 'Done')])
    ]),
    node('ActionSheet', {
        open: state.actionsOpen,
        onClose: () => set({ actionsOpen: false }),
        title: 'Share to',
        actions: [
            { label: 'Copy link', onPress: () => show('Copied') },
            { label: 'Delete', destructive: true, onPress: () => show('Deleted') }
        ]
    })
];

const tree = () => [
    node('Text', { variant: 'largeTitle' }, state.view === 'garage' ? 'Garage' : 'Components'),
    node('TabSwitcher', {
        value: state.view,
        onChange: (view) => set({ view }),
        options: [
            { id: 'garage', label: 'Garage' },
            { id: 'components', label: 'Components' }
        ]
    }),
    ...(state.view === 'garage' ? garage() : componentsView())
];

function render() {
    if (mounted) mounted.update(tree());
}

async function startGarage(host) {
    mounted = LBKit.mount(host, tree());
    useNuiEvent('carsUpdated', (cars) => set({ cars }));
    set({ cars: (await fetchNui('getCars')) ?? [] });
}

export { startGarage };
