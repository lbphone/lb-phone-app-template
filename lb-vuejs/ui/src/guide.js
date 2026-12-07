const guide = { stack: [], launches: [], settings: null, nextKey: 1, mounted: null };

const node = (component, props, children) => ({ component, props, children });
const text = (component, value, props) => node(component, props, value);
const box = (className, children, props) => node('Text', { as: 'div', className, ...props }, children);
const element = (component, props, ...children) => LBKit.React.createElement(LBKit[component], props, ...children);

const svg =
    (...shapes) =>
    () =>
        LBKit.React.createElement(
            'svg',
            { viewBox: '0 0 24 24', width: '1em', height: '1em', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
            ...shapes.map(([tag, attributes], index) => LBKit.React.createElement(tag, { key: index, ...attributes }))
        );

const line = (d) => svg(['path', { d }]);

const icons = {
    rows: line('M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01'),
    controls: svg(['path', { d: 'M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7z' }], ['circle', { cx: 16, cy: 12, r: 2.5 }]),
    sheet: svg(['path', { d: 'M4 4h16v16H4z' }], ['path', { d: 'M4 12h16M10 15.5h4' }]),
    navigation: line('M9 5l7 7-7 7'),
    chat: line('M20 11.5a8 8 0 0 1-11.6 7.2L4 20l1.3-4.2A8 8 0 1 1 20 11.5z'),
    people: line('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0'),
    popUp: line('M4 5h16v11H9l-5 4z'),
    pickers: line('M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'),
    camera: svg(['path', { d: 'M4 8h3l2-3h6l2 3h3v11H4z' }], ['circle', { cx: 12, cy: 13, r: 3.5 }]),
    call: line('M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z'),
    bell: line('M6 16v-5a6 6 0 1 1 12 0v5l2 2H4zM10 21h4'),
    tray: svg(['path', { d: 'M7 4h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6z' }], ['path', { d: 'M5 15h14M5 19h9' }]),
    widgets: line('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'),
    share: line('M12 3v12M7.5 7.5L12 3l4.5 4.5M5 13v7h14v-7'),
    openApp: line('M14 4h6v6M20 4l-9 9M18 14v6H4V6h6'),
    launch: line('M8 5v14l11-7z'),
    settings: svg(['path', { d: 'M4 7h9M19 7h1M4 17h3M13 17h7' }], ['circle', { cx: 16, cy: 7, r: 2.5 }], ['circle', { cx: 10, cy: 17, r: 2.5 }]),
    roundTrip: line('M4 8h14l-3.5-3.5M20 16H6l3.5 3.5'),
    inbox: line('M3 13h5l2 3h4l2-3h5M5.5 5h13L21 13v6H3v-6z'),
    message: line('M4 5h16v11H8l-4 4z'),
    video: line('M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5'),
    mail: line('M3 6h18v12H3zM3 6l9 7 9-7'),
    wifi: line('M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01')
};

const groups = [
    { id: 'kit', title: 'UI kit' },
    { id: 'components', title: 'Phone components' },
    { id: 'features', title: 'Phone features' },
    { id: 'lua', title: 'Lua and the page' }
];

const topics = [
    { id: 'rows', title: 'Rows and lists', summary: 'Rows, inset groups, swipe actions and badges', group: 'kit', color: 'blue', icon: icons.rows },
    { id: 'controls', title: 'Controls', summary: 'Toggles, sliders, choices, fields and search', group: 'kit', color: 'green', icon: icons.controls },
    { id: 'buttons', title: 'Buttons and sheets', summary: 'Buttons, sheets, alerts and action sheets', group: 'kit', color: 'orange', icon: icons.sheet },
    { id: 'navigation', title: 'Navigation', summary: 'Pages, the navigation bar and going back', group: 'kit', color: 'purple', icon: icons.navigation },
    { id: 'chat', title: 'Chat', summary: 'Chat bubbles, a header and a composer', group: 'kit', color: 'pink', icon: icons.chat },
    { id: 'people', title: 'People and media', summary: 'Avatars, profile rows, cards and galleries', group: 'kit', color: 'lightblue', icon: icons.people },

    { id: 'popups', title: 'Pop-ups and menus', summary: 'The phone’s pop-ups and context menus', group: 'components', color: 'grey', icon: icons.popUp },
    { id: 'pickers', title: 'Pickers', summary: 'Gallery, contacts, colours, emoji, GIFs and songs', group: 'components', color: 'red', icon: icons.pickers },
    { id: 'camera', title: 'Camera', summary: 'Photos and videos from the phone camera', group: 'components', color: 'darkblue', icon: icons.camera },
    { id: 'calls', title: 'Contact card and calls', summary: 'Open a contact card, dial and call', group: 'components', color: 'green', icon: icons.call },

    { id: 'notifications', title: 'Notifications', summary: 'From the page, from Lua and in GTA', group: 'features', color: 'red', icon: icons.bell },
    { id: 'live-tray', title: 'Live tray', summary: 'Live activity over the status bar', group: 'features', color: 'green', icon: icons.tray },
    { id: 'widgets', title: 'Widgets', summary: 'Home screen widgets your app ships', group: 'features', color: 'orange', icon: icons.widgets },
    { id: 'sharing', title: 'Sharing and AirShare', summary: 'Share to apps and to phones nearby', group: 'features', color: 'blue', icon: icons.share },
    { id: 'open-apps', title: 'Open other apps', summary: 'Messages, Mail, Birdy and more, filled in', group: 'features', color: 'purple', icon: icons.openApp },
    { id: 'launch', title: 'Launch data', summary: 'What your app gets when it opens', group: 'features', color: 'darkblue', icon: icons.launch },
    { id: 'settings', title: 'Settings and theme', summary: 'Theme, locale, status bar and home bar', group: 'features', color: 'grey', icon: icons.settings },

    { id: 'round-trip', title: 'Calling Lua', summary: 'fetchNui to a Lua callback and back', group: 'lua', color: 'orange', icon: icons.roundTrip },
    { id: 'lua-messages', title: 'Messages from Lua', summary: 'Lua pushes data to the page', group: 'lua', color: 'blue', icon: icons.inbox }
];

const findTopic = (id) => (typeof id === 'string' ? topics.find((topic) => topic.id === id) : undefined);

const say = (title, description) => components.setPopUp({ title, description, buttons: [{ title: 'OK', bold: true }] });

const paragraph = (value) => box('topic-text', [text('Text', value, { variant: 'description' })]);
const code = (value) => node('Text', { as: 'pre', className: 'topic-code' }, value.trim());
const section = (title, rows) => [text('GroupHeader', title), node('InsetGroup', undefined, rows)];
const buttonRow = (buttons) => box('topic-buttons', buttons);
const button = (variant, label, onClick, props) => node('Button', { variant, onClick, ...props }, label);
const inset = (children, className = '') => box(`topic-inset ${className}`.trim(), children);

const actionRow = ({ title, subtitle, value, tone = 'blue', onClick }) =>
    node('Row', { onClick }, [
        node('Row.Content', undefined, [text('Row.Title', title, { tone }), subtitle ? text('Row.Subtitle', subtitle) : null]),
        value !== undefined && value !== null ? node('Row.Trailing', undefined, [typeof value === 'object' ? value : text('Row.Value', value)]) : null
    ]);

const infoRow = ({ title, subtitle, value, trailing }) =>
    node('Row', undefined, [
        node('Row.Content', undefined, [text('Row.Title', title), subtitle ? text('Row.Subtitle', subtitle) : null]),
        node('Row.Trailing', undefined, [value !== undefined ? text('Row.Value', String(value)) : null, trailing ?? null])
    ]);

const plainRow = (title) => node('Row', undefined, [node('Row.Content', undefined, [text('Row.Title', title)])]);

const formatTime = (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

const describeLaunch = (data) => {
    if (data.via === 'airshare') return `AirShare from ${data.sender?.name ?? 'someone nearby'}`;
    if (data.via === 'share') return 'The share sheet';
    if (typeof data.widget === 'string') return 'A home screen widget';

    return 'OpenApp or setApp';
};

const loadFromLua = (page, callback) =>
    fetchNui(callback).then((result) => {
        if (result !== undefined && result !== null) page.set(result);
    });

const pictures = ['folds-dusk.webp', 'lens-iris.webp', 'lens-ocean.webp', 'silk-wine.webp'].map((file) => `https://cfx-nui-lb-phone/ui/dist/assets/img/backgrounds/default/${file}`);
const examplePicture = pictures[2];
const startingInbox = ['Lamar: You around?', 'Pillbox: Your appointment is at 3', 'Bank: Card payment of $420'];
const places = ['Del Perro Pier', 'Legion Square', 'Mirror Park', 'Paleto Bay', 'Sandy Shores', 'Vinewood Hills'];
const replies = ['Say less.', 'On my way.', 'You owe me one.', 'Meet me at the pier.'];
const shareable = ['live-tray', 'widgets', 'chat', 'sharing'];

const picture = (url) => inset([node('ImageGallery', { images: [url], onImageClick: () => components.setFullscreenImage(url) })], 'topic-gallery');

const pages = {
    home: {
        bare: true,
        start: () => ({ search: '' }),
        view: ({ state, set }) => {
            const query = state.search.trim().toLowerCase();
            const found = topics.filter((topic) => `${topic.title} ${topic.summary}`.toLowerCase().includes(query));

            return [
                box('topic-body', [
                    inset([node('NavBar', { title: 'App Guide', largeTitle: true })]),
                    inset([node('SearchField', { placeholder: 'Search', onChange: (event) => set({ search: event.target.value }) })]),
                    groups.map((group) => {
                        const inGroup = found.filter((topic) => topic.group === group.id);

                        if (inGroup.length === 0) return null;

                        return section(
                            group.title,
                            inGroup.map((topic) =>
                                node('Row', { key: topic.id, onClick: () => navigation.push(topic.id) }, [
                                    node('Row.Leading', undefined, [node('IconTile', { icon: topic.icon(), color: topic.color })]),
                                    node('Row.Content', undefined, [text('Row.Title', topic.title), query ? text('Row.Subtitle', topic.summary) : null]),
                                    node('Row.Trailing', undefined, [node('Row.Chevron')])
                                ])
                            )
                        );
                    }),
                    found.length === 0 ? paragraph(`No topic matches “${state.search}”.`) : null,
                    found.length > 0 && !query ? paragraph('Every page has a live demo and the code behind it. The source is in ui/src/guide.js.') : null
                ])
            ];
        }
    },

    rows: {
        title: 'Rows and lists',
        intro: 'Rows sit in inset groups, like the phone’s Settings app. A row has a leading slot, its content and a trailing slot.',
        start: () => ({ inbox: startingInbox, pinned: null }),
        view: ({ state, set }) => [
            section('Rows', [
                node('Row', { onClick: () => say('Wi-Fi', 'A row with an icon tile, a value and a chevron.') }, [
                    node('Row.Leading', undefined, [node('IconTile', { icon: icons.wifi(), color: 'blue' })]),
                    node('Row.Content', undefined, [text('Row.Title', 'Wi-Fi')]),
                    node('Row.Trailing', undefined, [text('Row.Value', 'Home-5G'), node('Row.Chevron')])
                ]),
                node('Row', undefined, [node('Row.Content', undefined, [text('Row.Title', 'Two lines'), text('Row.Subtitle', 'Row.Subtitle sits under the title')])]),
                node('Row', undefined, [node('Row.Content', undefined, [text('Row.Title', 'Updates')]), node('Row.Trailing', undefined, [text('Row.Badge', '3'), node('Row.Chevron')])]),
                node('Row', { onClick: () => say('Signed out') }, [node('Row.Content', undefined, [text('Row.Title', 'Sign out', { tone: 'red' })])])
            ]),
            code(`
node('InsetGroup', undefined, [
    node('Row', { onClick: openWifi }, [
        node('Row.Leading', undefined, [
            node('IconTile', { icon: wifiIcon(), color: 'blue' })
        ]),
        node('Row.Content', undefined, [
            node('Row.Title', undefined, 'Wi-Fi')
        ]),
        node('Row.Trailing', undefined, [
            node('Row.Value', undefined, 'Home-5G'),
            node('Row.Chevron')
        ])
    ])
])`),

            section('Swipe a row', [
                ...state.inbox.map((message) =>
                    node(
                        'SwipeRow',
                        {
                            key: message,
                            actions: [{ label: 'Delete', destructive: true, onPress: () => set({ inbox: state.inbox.filter((item) => item !== message) }) }],
                            leadingActions: [{ label: state.pinned === message ? 'Unpin' : 'Pin', tone: 'orange', onPress: () => set({ pinned: state.pinned === message ? null : message }) }]
                        },
                        [node('Row', undefined, [node('Row.Content', undefined, [text('Row.Title', message, { bold: state.pinned === message }), state.pinned === message ? text('Row.Subtitle', 'Pinned') : null])])]
                    )
                ),
                state.inbox.length === 0 ? plainRow('Inbox empty') : null
            ]),
            state.inbox.length < startingInbox.length ? buttonRow([button('gray', 'Bring them back', () => set({ inbox: startingInbox }))]) : null,
            paragraph('Swipe left to delete, swipe right to pin.'),
            code(`
node('SwipeRow', {
    actions: [
        { label: 'Delete', destructive: true, onPress: remove }
    ],
    leadingActions: [
        { label: 'Pin', tone: 'orange', onPress: pin }
    ]
}, [node('Row', undefined, [...])])`)
        ]
    },

    controls: {
        title: 'Controls',
        intro: 'Every control here is the phone’s own. You keep the value in your state and the control shows it.',
        start: () => ({ airplane: false, brightness: 70, period: 'week', speed: 'standard', name: '', search: '' }),
        view: ({ state, set }) => {
            const found = places.filter((place) => place.toLowerCase().includes(state.search.toLowerCase()));

            return [
                section('Toggle and slider', [
                    infoRow({ title: 'Airplane Mode', trailing: node('Toggle', { checked: state.airplane, onChange: () => set({ airplane: !state.airplane }) }) }),
                    infoRow({ title: 'Brightness', value: `${state.brightness}%` }),
                    box('topic-slider', [node('Slider', { min: 0, max: 100, step: 1, value: state.brightness, onChange: (brightness) => set({ brightness }) })])
                ]),
                code(`
node('Toggle', {
    checked: state.airplane,
    onChange: () => set({ airplane: !state.airplane })
})

node('Slider', {
    min: 0,
    max: 100,
    value: state.brightness,
    onChange: (brightness) => set({ brightness })
})`),

                text('GroupHeader', 'Tab switcher'),
                inset([
                    node('TabSwitcher', {
                        value: state.period,
                        onChange: (period) => set({ period }),
                        options: [
                            { id: 'day', label: 'Day' },
                            { id: 'week', label: 'Week' },
                            { id: 'month', label: 'Month' }
                        ]
                    })
                ]),
                paragraph(`Showing this ${state.period}.`),

                section('Pick one', [
                    node('Selectable', { title: 'Standard', description: '2 to 3 days', selected: state.speed === 'standard', onSelect: () => set({ speed: 'standard' }) }),
                    node('Selectable', { title: 'Express', description: 'Tomorrow', selected: state.speed === 'express', onSelect: () => set({ speed: 'express' }) }),
                    node('Selectable', { title: 'Same day', description: 'Before 18:00', selected: state.speed === 'same-day', onSelect: () => set({ speed: 'same-day' }) })
                ]),

                section('Field', [
                    infoRow({ title: 'Name', trailing: node('Field', { value: state.name, placeholder: 'Your name', maxLength: 24, onChange: (event) => set({ name: event.target.value }) }) }),
                    infoRow({ title: 'Hello', value: state.name || 'stranger' })
                ]),

                text('GroupHeader', 'Search'),
                inset([node('SearchField', { placeholder: 'Search places', onChange: (event) => set({ search: event.target.value }) })]),
                node('InsetGroup', undefined, found.length ? found.map((place) => plainRow(place)) : [plainRow('No places match')])
            ];
        }
    },

    buttons: {
        title: 'Buttons and sheets',
        intro: 'Four button styles, and the kit’s sheets and dialogs. Each button below opens one.',
        start: () => ({ open: null, saving: false }),
        view: ({ state, set }) => {
            const close = () => set({ open: null });
            const save = () => {
                set({ saving: true });
                setTimeout(() => set({ saving: false }), 1500);
            };

            return [
                text('GroupHeader', 'Buttons'),
                buttonRow([
                    button('filled', 'Sheet', () => set({ open: 'sheet' })),
                    button('gray', 'Page sheet', () => set({ open: 'page' })),
                    button('plain', 'Action sheet', () => set({ open: 'actions' })),
                    button('destructive', 'Alert', () => set({ open: 'alert' }))
                ]),
                buttonRow([button('filled', 'Save with loading', save, { fullWidth: true, loading: state.saving })]),
                code(`
node('Button', { variant: 'filled', onClick: open }, 'Sheet')
node('Button', { variant: 'gray' }, 'Page sheet')
node('Button', { variant: 'plain' }, 'Action sheet')
node('Button', { variant: 'destructive' }, 'Alert')
node('Button', { variant: 'filled', loading: true }, 'Save')`),

                section('More', [actionRow({ title: 'Modal', onClick: () => set({ open: 'modal' }) }), infoRow({ title: 'Activity indicator', trailing: node('ActivityIndicator') })]),

                node('Sheet', { open: state.open === 'sheet', onClose: close }, [
                    box('topic-sheet', [
                        text('Text', 'A sheet', { variant: 'navTitle' }),
                        text('Text', 'It is only as tall as what is inside it. Swipe it down or tap Done.', { variant: 'description' }),
                        button('filled', 'Done', close, { fullWidth: true })
                    ])
                ]),
                code(`
node('Sheet', { open: state.open, onClose: close }, [
    node('Text', { variant: 'navTitle' }, 'A sheet'),
    node('Button', { variant: 'filled', onClick: close }, 'Done')
])`),

                node(
                    'PageSheet',
                    {
                        open: state.open === 'page',
                        onClose: close,
                        title: 'Page sheet',
                        leading: element('Button', { variant: 'plain', onClick: close }, 'Cancel'),
                        trailing: element('Button', { variant: 'plain', onClick: close }, 'Done')
                    },
                    section(
                        'Tall content',
                        ['Name', 'Phone number', 'Email', 'Address'].map((label) =>
                            node('Row', { key: label }, [node('Row.Content', undefined, [text('Row.Title', label)]), node('Row.Trailing', undefined, [node('Row.Chevron')])])
                        )
                    )
                ),

                node('ActionSheet', {
                    open: state.open === 'actions',
                    onClose: close,
                    title: 'Photo',
                    actions: [
                        { label: 'Save to Photos', onPress: () => say('Saved') },
                        { label: 'Copy', onPress: () => say('Copied') },
                        { label: 'Delete', destructive: true, onPress: () => say('Deleted') }
                    ]
                }),

                node('Alert', {
                    open: state.open === 'alert',
                    onClose: close,
                    title: 'Delete this note?',
                    message: 'It is removed from every device.',
                    buttons: [
                        { label: 'Cancel', variant: 'gray' },
                        { label: 'Delete', variant: 'destructive', onPress: () => say('Deleted') }
                    ]
                }),

                node('Modal', { open: state.open === 'modal', onClose: close, title: 'Modal' }, [
                    box('topic-sheet', [text('Text', 'A modal covers the app until it is closed.', { variant: 'description' }), button('filled', 'Close', close, { fullWidth: true })])
                ])
            ];
        }
    },

    navigation: {
        title: 'Navigation',
        intro: 'This app keeps its pages in a list. Opening a topic pushes a page onto it, and the back button in the NavBar pops it off.',
        view: () => [
            section('Try it', [
                actionRow({ title: 'Push a page', subtitle: "navigation.push('nested', { depth: 1 })", onClick: () => navigation.push('nested', { depth: 1 }) }),
                infoRow({ title: 'Pages open', value: guide.stack.length })
            ]),
            code(`
const navigation = {
    push: (id, params) => {
        guide.stack.push({ id, params });
        render();
    },
    pop: () => {
        guide.stack.pop();
        render();
    }
};

node('NavBar', { title: 'Rows', onBack: navigation.pop })`),
            paragraph('A NavBar shows its back button when you give it onBack. The home page leaves it out, so it has none.')
        ]
    },

    nested: {
        title: ({ params }) => `Page ${params.depth ?? 1}`,
        intro: ({ params }) => `Pushed with the params { depth: ${params.depth ?? 1} }. Each page reads its params when it is drawn.`,
        view: ({ params }) => {
            const depth = params.depth ?? 1;

            return [
                section('Go on', [
                    actionRow({ title: 'Push another page', onClick: () => navigation.push('nested', { depth: depth + 1 }) }),
                    actionRow({ title: 'Go back', subtitle: 'navigation.pop()', onClick: navigation.pop }),
                    actionRow({ title: 'Back to the guide', subtitle: "navigation.reset('home')", onClick: () => navigation.reset('home') })
                ])
            ];
        }
    },

    chat: {
        title: 'Chat',
        intro: 'The parts the phone’s Messages app is made of. Type a message and send it.',
        start: () => ({
            draft: '',
            messages: [
                { id: 1, sender: 'other', text: 'You still got the car?' },
                { id: 2, sender: 'self', text: 'Parked it at Legion Square' },
                { id: 3, sender: 'other', text: 'Bet. I’ll pick it up later' }
            ]
        }),
        view: ({ state, set }) => {
            const send = () => {
                const message = state.draft.trim();

                if (!message) return;

                set({ draft: '', messages: [...state.messages, { id: Date.now(), sender: 'self', text: message }] });
                setTimeout(() => set({ messages: [...state.messages, { id: Date.now(), sender: 'other', text: replies[state.messages.length % replies.length] }] }), 900);
            };

            return [
                box('topic-chat', [
                    node('ChatHeader', { avatar: element('Avatar', { name: 'Lamar Davis', size: '2.25rem' }), title: 'Lamar', subtitle: 'Online' }),
                    box(
                        'topic-chat-messages',
                        state.messages.map((message, index) =>
                            node('ChatBubble', { key: message.id, sender: message.sender, reactions: index === 1 ? [{ emoji: '👍', count: 1 }] : undefined }, [box('ui-chat-bubble-content', message.text)])
                        )
                    ),
                    node('ChatComposer', { value: state.draft, onChange: (draft) => set({ draft }), onSend: send, placeholder: 'Message', canSend: state.draft.trim().length > 0 })
                ]),
                code(`
node('ChatHeader', {
    avatar: element('Avatar', { name: 'Lamar Davis' }),
    title: 'Lamar',
    subtitle: 'Online'
})

node('ChatBubble', { sender: 'other' }, [
    node('Text', {
        as: 'div',
        className: 'ui-chat-bubble-content'
    }, 'You still got the car?')
])

node('ChatComposer', {
    value: state.draft,
    onChange: (draft) => set({ draft }),
    onSend: send
})`),
                paragraph('Props such as avatar take a React element. Build one with LBKit.React.createElement, as element() does in guide.js.')
            ];
        }
    },

    people: {
        title: 'People and media',
        intro: 'Profiles, avatars, cards and pictures.',
        start: () => ({ plan: 'basic' }),
        view: ({ state, set }) => {
            const settings = guide.settings;

            return [
                section('Profile row', [node('ProfileRow', { avatar: settings?.avatar, name: settings?.name ?? 'You', info: 'This is you, from getSettings()', onClick: () => say(settings?.name ?? 'You') })]),

                text('GroupHeader', 'Avatars'),
                inset(
                    [
                        node('Avatar', { name: 'Franklin Clinton', size: '3rem' }),
                        node('Avatar', { name: 'Lamar Davis', size: '3rem' }),
                        node('Avatar', { src: settings?.avatar, name: settings?.name, size: '3rem' }),
                        node('AvatarGroup', { names: ['Franklin Clinton', 'Lamar Davis', 'Tanisha Jackson'], size: '3rem' })
                    ],
                    'topic-avatars'
                ),

                text('GroupHeader', 'Action buttons'),
                inset(
                    [
                        node('ActionButton', { icon: icons.message(), label: 'Message', onClick: () => say('Message') }),
                        node('ActionButton', { icon: icons.call(), label: 'Call', tone: 'green', onClick: () => say('Call') }),
                        node('ActionButton', { icon: icons.video(), label: 'Video', onClick: () => say('Video') }),
                        node('ActionButton', { icon: icons.mail(), label: 'Mail', onClick: () => say('Mail') })
                    ],
                    'topic-actions'
                ),

                text('GroupHeader', 'Cards'),
                inset(
                    [
                        { id: 'basic', title: 'Basic', price: '$9' },
                        { id: 'plus', title: 'Plus', price: '$19' }
                    ].map((option) =>
                        node('Card', { key: option.id, selected: state.plan === option.id, onClick: () => set({ plan: option.id }) }, [
                            box('topic-card', [text('Text', option.title, { variant: 'rowTitle' }), text('Text', `${option.price} a month`, { variant: 'description' })])
                        ])
                    ),
                    'topic-cards'
                ),

                text('GroupHeader', 'Image gallery'),
                inset([node('ImageGallery', { images: pictures, onImageClick: (index) => components.setFullscreenImage(pictures[index]) })], 'topic-gallery'),
                code(`
node('ProfileRow', { avatar, name: 'You', info: 'Online' })
node('Avatar', { name: 'Lamar Davis', size: '3rem' })
node('ActionButton', { icon: callIcon(), label: 'Call' })
node('Card', { selected: true, onClick: choose }, [...])
node('ImageGallery', { images: urls, onImageClick: open })`)
            ];
        }
    },

    popups: {
        title: 'Pop-ups and menus',
        intro: 'The phone draws these over your app, the same way its own apps do. A button’s cb runs when it is pressed.',
        start: () => ({ answer: 'Nothing yet' }),
        view: ({ state, set }) => {
            const answer = (value) => () => set({ answer: value });

            const twoButtons = () =>
                components.setPopUp({
                    title: 'Save changes?',
                    description: 'Your edits stay on this phone.',
                    buttons: [
                        { title: 'Cancel', cb: answer('Cancel') },
                        { title: 'Save', bold: true, cb: answer('Save') }
                    ]
                });

            const withField = () => {
                let name = '';

                components.setPopUp({
                    title: 'New folder',
                    description: 'Give the folder a name.',
                    input: { placeholder: 'Name', minCharacters: 1, maxCharacters: 24, onChange: (value) => (name = value) },
                    buttons: [{ title: 'Cancel' }, { title: 'Create', bold: true, cb: () => set({ answer: `Folder “${name}”` }) }]
                });
            };

            const withFields = () => {
                const login = { user: '', code: '' };

                components.setPopUp({
                    title: 'Sign in',
                    inputs: [
                        { placeholder: 'Username', onChange: (value) => (login.user = value) },
                        { placeholder: 'Code', type: 'number', maxCharacters: 4, onChange: (value) => (login.code = value) }
                    ],
                    buttons: [{ title: 'Cancel' }, { title: 'Sign in', bold: true, cb: () => set({ answer: `${login.user || 'nobody'} with code ${login.code || 'none'}` }) }]
                });
            };

            const stacked = () =>
                components.setPopUp({
                    title: 'Leave the group?',
                    vertical: true,
                    buttons: [
                        { title: 'Leave', color: 'red', cb: answer('Leave') },
                        { title: 'Mute instead', cb: answer('Mute instead') },
                        { title: 'Cancel', bold: true, cb: answer('Cancel') }
                    ]
                });

            const contextMenu = () =>
                components.setContextMenu({
                    title: 'Photo',
                    buttons: [
                        { title: 'Share', cb: answer('Share') },
                        { title: 'Duplicate', cb: answer('Duplicate') },
                        { title: 'Delete', color: 'red', cb: answer('Delete') }
                    ]
                });

            return [
                section('Pop-ups', [
                    actionRow({ title: 'Two buttons', onClick: twoButtons }),
                    actionRow({ title: 'With a text field', onClick: withField }),
                    actionRow({ title: 'With two fields', onClick: withFields }),
                    actionRow({ title: 'Stacked buttons', onClick: stacked })
                ]),
                section('Menus', [actionRow({ title: 'Context menu', onClick: contextMenu })]),
                section('Result', [infoRow({ title: 'You chose', value: state.answer })]),
                code(`
components.setPopUp({
    title: 'New folder',
    input: { placeholder: 'Name', onChange: (value) => (name = value) },
    buttons: [
        { title: 'Cancel' },
        { title: 'Create', bold: true, cb: () => create(name) }
    ]
});

components.setContextMenu({
    title: 'Photo',
    buttons: [{ title: 'Delete', color: 'red', cb: remove }]
});`)
            ];
        }
    },

    pickers: {
        title: 'Pickers',
        intro: 'Ask the player to choose something from their phone. What they pick comes back to your callback.',
        start: () => ({}),
        view: ({ state, set }) => {
            const image = state.gif ?? state.photo;

            const pickPhoto = () =>
                components.setGallery({
                    includeImages: true,
                    onSelect: (data) => {
                        const photo = Array.isArray(data) ? data[0] : data;

                        if (photo?.src) set({ photo: photo.src, gif: undefined });
                    }
                });

            return [
                section('Pick', [
                    actionRow({ title: 'A photo', value: state.photo ? 'Picked' : undefined, onClick: pickPhoto }),
                    actionRow({ title: 'A contact', value: state.contact, onClick: () => components.setContactSelector({ onSelect: (contact) => set({ contact: contact.name ?? formatPhoneNumber(contact.number) }) }) }),
                    actionRow({
                        title: 'A colour',
                        value: state.color ? node('Text', { as: 'span', className: 'topic-swatch', style: { background: state.color } }) : undefined,
                        onClick: () => components.setColorPicker({ defaultColor: state.color ?? '#0a84ff', onClose: (color) => set({ color }) })
                    }),
                    actionRow({ title: 'An emoji', value: state.emoji, onClick: () => components.setEmojiPickerVisible({ onSelect: (emoji) => set({ emoji: emoji?.emoji }) }) }),
                    actionRow({ title: 'A GIF', value: state.gif ? 'Picked' : undefined, onClick: () => components.setGifPickerVisible({ onSelect: (gif) => set({ gif }) }) }),
                    actionRow({ title: 'A song', value: state.song, onClick: () => components.setMusicSelector({ onSelect: (song) => set({ song: song.title }) }) })
                ]),
                image ? picture(image) : null,
                code(`
components.setGallery({ includeImages: true, onSelect: (photo) => use(photo.src) });
components.setContactSelector({ onSelect: (contact) => use(contact.number) });
components.setColorPicker({ defaultColor: '#0a84ff', onClose: use });
components.setEmojiPickerVisible({ onSelect: (emoji) => use(emoji.emoji) });
components.setGifPickerVisible({ onSelect: use });
components.setMusicSelector({ onSelect: (song) => use(song.src) });
components.setFullscreenImage(url);`)
            ];
        }
    },

    camera: {
        title: 'Camera',
        intro: 'Opens the phone camera on top of your app and hands you a link to what was taken.',
        start: () => ({ type: 'Photo', camera: 'rear', saveToGallery: false, result: null }),
        view: ({ state, set }) => {
            const open = () =>
                useCamera((url) => url && set({ result: { url, type: state.type } }), {
                    default: { type: state.type, camera: state.camera },
                    permissions: { takePhoto: state.type === 'Photo', takeVideo: state.type === 'Video', flipCamera: true, toggleFlash: true },
                    saveToGallery: state.saveToGallery
                });

            return [
                section('Take', [
                    node('Selectable', { title: 'Photo', selected: state.type === 'Photo', onSelect: () => set({ type: 'Photo' }) }),
                    node('Selectable', { title: 'Video', selected: state.type === 'Video', onSelect: () => set({ type: 'Video' }) })
                ]),
                text('GroupHeader', 'Camera'),
                inset([
                    node('TabSwitcher', {
                        value: state.camera,
                        onChange: (camera) => set({ camera }),
                        options: [
                            { id: 'rear', label: 'Rear' },
                            { id: 'front', label: 'Front' }
                        ]
                    })
                ]),
                node('InsetGroup', undefined, [infoRow({ title: 'Save to Photos', trailing: node('Toggle', { checked: state.saveToGallery, onChange: () => set({ saveToGallery: !state.saveToGallery }) }) })]),
                buttonRow([button('filled', 'Open the camera', open, { fullWidth: true })]),
                state.result?.type === 'Photo' ? picture(state.result.url) : null,
                state.result?.type === 'Video' ? section('Your video', [infoRow({ title: 'Recorded', value: 'Yes' })]) : null,
                state.result?.type === 'Video' ? code(state.result.url) : null,
                code(`
useCamera((url) => show(url), {
    default: { type: 'Photo', camera: 'rear' },
    permissions: { takePhoto: true, flipCamera: true, toggleFlash: true },
    saveToGallery: false
});`)
            ];
        }
    },

    calls: {
        title: 'Contact card and calls',
        intro: 'Pick someone, then open their contact card or call them. The dial pad at the bottom calls any number.',
        start: () => ({ person: null, dialed: '' }),
        view: ({ state, set }) => {
            const person = state.person;
            const choose = () =>
                components.setContactSelector({ onSelect: (contact) => set({ person: { name: contact.name ?? formatPhoneNumber(contact.number), number: contact.number, avatar: contact.avatar } }) });

            return [
                section('Contact', [
                    person ? node('ProfileRow', { avatar: person.avatar, name: person.name, info: formatPhoneNumber(person.number), onClick: choose }) : actionRow({ title: 'Choose a contact', onClick: choose })
                ]),
                person
                    ? inset(
                          [
                              node('ActionButton', { icon: icons.people(), label: 'Card', onClick: () => setContactModal(person.number) }),
                              node('ActionButton', { icon: icons.call(), label: 'Call', tone: 'green', onClick: () => createCall({ number: person.number }) }),
                              node('ActionButton', { icon: icons.video(), label: 'Video', onClick: () => createCall({ number: person.number, videoCall: true }) })
                          ],
                          'topic-actions'
                      )
                    : null,
                code(`
setContactModal(number);
createCall({ number });
createCall({ number, videoCall: true });`),

                text('GroupHeader', 'Dial pad'),
                box('topic-dialpad', [
                    node('DialPad', {
                        value: state.dialed,
                        onKeyDown: (key) => set({ dialed: (state.dialed + key).slice(0, 15) }),
                        onDelete: () => set({ dialed: state.dialed.slice(0, -1) }),
                        onCall: () => state.dialed && createCall({ number: state.dialed }),
                        callDisabled: !state.dialed
                    })
                ]),
                paragraph('Calls made here are real calls, the same as from the Phone app.')
            ];
        }
    },

    notifications: {
        title: 'Notifications',
        intro: 'Send a notification from your page or from Lua. Both show under your app’s name and icon.',
        start: () => ({ title: 'Order ready', content: 'Your food is waiting at the counter.' }),
        view: ({ state, set }) => [
            section('Notification', [
                infoRow({ title: 'Title', trailing: node('Field', { value: state.title, placeholder: 'Title', maxLength: 40, onChange: (event) => set({ title: event.target.value }) }) }),
                infoRow({ title: 'Text', trailing: node('Field', { value: state.content, placeholder: 'Text', maxLength: 120, onChange: (event) => set({ content: event.target.value }) }) })
            ]),
            section('Send it', [
                actionRow({ title: 'From the page', subtitle: 'sendNotification', onClick: () => sendNotification({ title: state.title || 'App Guide', content: state.content }) }),
                actionRow({ title: 'From Lua', subtitle: "exports['lb-phone']:SendNotification", onClick: () => fetchNui('notify', { title: state.title || 'App Guide', content: state.content }) }),
                actionRow({ title: 'As a GTA notification', subtitle: 'A native, outside the phone', onClick: () => fetchNui('drawNotification', { message: state.content || state.title }) })
            ]),
            code(`
sendNotification({ title: 'Order ready', content: 'Your food is waiting.' });`),
            code(`
exports["lb-phone"]:SendNotification({
    app = Config.Identifier,
    title = "Order ready",
    content = "Your food is waiting."
})`)
        ]
    },

    'live-tray': {
        title: 'Live tray',
        intro: 'A live tray sits over the status bar while something is going on, like a delivery or a timer. Lua shows it, updates it and removes it. Tap it to open it up.',
        start: () => ({ visible: false, progress: 0, text: '' }),
        enter: (page) => loadFromLua(page, 'tray:get'),
        messages: { trayUpdated: (page, tray) => page.set(tray) },
        view: ({ state }) => [
            buttonRow([
                button('filled', state.visible ? 'Start over' : 'Show', () => fetchNui('tray:show')),
                button('gray', 'New text', () => fetchNui('tray:text'), { disabled: !state.visible }),
                button('destructive', 'Remove', () => fetchNui('tray:remove'), { disabled: !state.visible })
            ]),
            section('The tray now', [
                infoRow({ title: 'Showing', value: state.visible ? 'Yes' : 'No' }),
                infoRow({ title: 'Text', value: state.visible ? state.text : '–' }),
                infoRow({ title: 'Progress', value: `${state.progress}%` }),
                box('topic-slider', [node('Slider', { min: 0, max: 100, step: 5, value: state.progress, onChange: (progress) => state.visible && fetchNui('tray:progress', { progress }) })]),
                infoRow({ title: 'Last event', value: state.event ?? 'None yet' })
            ]),
            paragraph('The delivery moves on its own every second. Drag the slider to move it yourself, or tap a button in the open tray.'),
            code(`
local trayId = exports["lb-phone"]:ShowLiveTray({
    icon = "IoCube",
    title = "Delivery",
    text = "On the way",
    color = "#30d158",
    progress = 0,
    buttons = {
        { id = "call", icon = "IoCall", color = "green", click = CallDriver },
        { id = "cancel", icon = "IoClose", color = "red", click = Cancel }
    },
    handlers = {
        remove = function() print("swiped away") end
    }
})

exports["lb-phone"]:UpdateLiveTray(trayId, "progress", 40)
exports["lb-phone"]:RemoveLiveTray(trayId)`)
        ]
    },

    widgets: {
        title: 'Widgets',
        intro: 'This app ships three home screen widgets. Hold the home screen, tap + and find this app to add them. Change them here and watch the home screen.',
        start: () => ({ counter: 0, todos: [], game: [], draft: '' }),
        enter: (page) => loadFromLua(page, 'widgets:get'),
        messages: { widgetsUpdated: (page, widgets) => page.set(widgets) },
        view: ({ state, set }) => {
            const add = () => {
                const label = state.draft.trim();

                if (!label) return;

                fetchNui('widgets:addTodo', { label });
                set({ draft: '' });
            };

            return [
                section('Counter, a stat widget', [infoRow({ title: 'Count', value: state.counter })]),
                buttonRow([
                    button('gray', '− 1', () => fetchNui('widgets:count', { by: -1 })),
                    button('filled', '+ 1', () => fetchNui('widgets:count', { by: 1 })),
                    button('plain', 'Reset', () => fetchNui('widgets:count', { reset: true }))
                ]),

                section('To-do, a list widget', [
                    ...state.todos.map((todo, index) =>
                        node('SwipeRow', { key: `${index}-${todo}`, actions: [{ label: 'Done', tone: 'green', onPress: () => fetchNui('widgets:removeTodo', { index: index + 1 }) }] }, [plainRow(todo)])
                    ),
                    infoRow({ title: 'New', trailing: node('Field', { value: state.draft, placeholder: 'Add a to-do', maxLength: 30, onChange: (event) => set({ draft: event.target.value }) }) }),
                    actionRow({ title: 'Add', onClick: add })
                ]),

                section(
                    'In the game, a stats widget',
                    (state.game ?? []).map((item) => infoRow({ title: item.label, value: item.value }))
                ),
                paragraph('Lua sends these to the widget every 10 seconds, with nothing from the page.'),

                section('From the home screen', [infoRow({ title: 'Last widget event', value: state.event ?? 'None yet' })]),
                paragraph('Widget buttons run in Lua, so the home screen changes without opening the app. Tapping a widget opens the app with the launch data { widget = "counter" }.'),
                code(`
exports["lb-phone"]:AddCustomApp({
    ...
    widgets = {
        {
            id = "counter",
            name = "Counter",
            description = "A number you change from the app.",
            sizes = { "small", "medium" },
            layout = "stat",
            data = {
                value = "0",
                caption = "taps",
                buttons = { { id = "add", label = "Add one", icon = "IoAdd", click = AddOne } }
            }
        }
    }
})

exports["lb-phone"]:UpdateCustomWidget(Config.Identifier, "counter", "value", "1")`)
            ];
        }
    },

    sharing: {
        title: 'Sharing and AirShare',
        intro: 'Share your own content to other apps, or to a phone within 10 metres with AirShare. The app that receives it opens with launch data.',
        view: () => {
            const latest = guide.launches[0];
            const received = guide.launches.find((launch) => launch.data.share);

            const shareTopic = (id) => {
                const topic = findTopic(id);

                Share({
                    type: 'tip',
                    data: { topic: topic.id },
                    preview: { title: topic.title, subtitle: 'App Guide' },
                    text: `${topic.title}: ${topic.summary}`,
                    buttons: [{ title: 'Copy the title', cb: () => say('Copied', topic.title) }]
                });
            };

            const chooseTopic = () => components.setContextMenu({ title: 'Share a page', buttons: shareable.map((id) => ({ title: findTopic(id).title, cb: () => shareTopic(id) })) });

            return [
                section(
                    'How this app was opened',
                    latest
                        ? [
                              infoRow({ title: 'From', value: describeLaunch(latest.data) }),
                              infoRow({ title: 'At', value: formatTime(latest.at) }),
                              latest.data.share ? infoRow({ title: 'Type', value: latest.data.share.type }) : null
                          ]
                        : [infoRow({ title: 'From', subtitle: 'No launch data yet', value: 'Its icon' })]
                ),

                section('Share', [
                    actionRow({ title: 'Share a guide page', subtitle: 'Your own type, with a preview', onClick: chooseTopic }),
                    actionRow({ title: 'Share a location', subtitle: 'The built-in location type', onClick: () => Share({ type: 'location', data: { name: 'Legion Square', x: 195.0, y: -933.0 } }) }),
                    actionRow({ title: 'Share a note', subtitle: 'The built-in note type', onClick: () => Share({ type: 'note', data: { title: 'App Guide', content: 'Shared from the App Guide template.' } }) })
                ]),
                typeof Share === 'function' ? null : paragraph('Sharing needs lb-phone 3.0 or newer.'),
                paragraph('Pick a phone in the AirShare row to send a guide page to a player nearby. Their phone opens this app on that page.'),
                code(`
Share({
    type: 'tip',
    data: { topic: 'live-tray' },
    preview: { title: 'Live tray', subtitle: 'App Guide' },
    text: 'Live tray: live activity over the status bar'
});`),

                section('Receive', [infoRow({ title: 'Last received', value: received ? received.data.share.type : 'Nothing yet' })]),
                received ? code(JSON.stringify(received.data.share, null, 4)) : null,
                paragraph('This app accepts photos, locations and notes. Share one from Photos, Maps or Notes, pick this app, and it opens here with what you shared.'),
                code(`
exports["lb-phone"]:AddCustomApp({
    ...
    share = {
        accepts = { "image", "location", "note", Config.Identifier .. ":tip" },
        label = "Open in App Guide"
    }
})`)
            ];
        }
    },

    'open-apps': {
        title: 'Open other apps',
        intro: 'Open any app on the phone. The compose screens can be filled in for the player, and nothing is sent until they send it.',
        view: () => [
            section('Open', [
                actionRow({ title: 'Settings', subtitle: "setApp('Settings')", onClick: () => setApp('Settings') }),
                actionRow({ title: 'A new message', subtitle: 'Messages, NewMessage', onClick: () => setApp({ name: 'Messages', data: { view: 'NewMessage', text: 'Sent from the App Guide' } }) }),
                actionRow({ title: 'A new mail', subtitle: 'Mail, NewMail', onClick: () => setApp({ name: 'Mail', data: { view: 'NewMail', subject: 'Hello', text: 'Written in the App Guide' } }) }),
                actionRow({ title: 'A new post on Birdy', subtitle: 'Twitter, NewPost', onClick: () => setApp({ name: 'Twitter', data: { view: 'NewPost', text: 'Trying the App Guide' } }) }),
                actionRow({
                    title: 'A new post on InstaPic',
                    subtitle: 'Instagram, NewPost',
                    onClick: () => setApp({ name: 'Instagram', data: { view: 'NewPost', attachments: [examplePicture], caption: 'Shared from the App Guide', location: 'Los Santos' } })
                })
            ]),
            code(`
setApp({
    name: 'Messages',
    data: { view: 'NewMessage', recipients: ['5551234'], text: 'On my way' }
});`),
            code(`
exports["lb-phone"]:OpenApp("Mail", {
    view = "NewMail",
    recipient = "john@example.com",
    subject = "Invoice"
})`)
        ]
    },

    launch: {
        title: 'Launch data',
        intro: 'When your app is opened with data, OnLaunch hands it to you, whether the app was closed or already open. This app uses it to open the right page.',
        view: () => {
            const latest = guide.launches[0];

            return [
                section('Try it', [
                    actionRow({ title: 'Reopen on the Widgets page', subtitle: 'setApp with your own identifier', onClick: () => setApp({ name: appIdentifier, data: { topic: 'widgets' } }) }),
                    actionRow({ title: 'Let Lua open this page', subtitle: "exports['lb-phone']:OpenApp", onClick: () => fetchNui('openApp', { topic: 'launch' }) })
                ]),
                section(
                    'This session',
                    guide.launches.length === 0 ? [infoRow({ title: 'No launch data yet' })] : guide.launches.slice(0, 5).map((launch) => infoRow({ title: describeLaunch(launch.data), value: formatTime(launch.at) }))
                ),
                latest ? code(JSON.stringify(latest.data, null, 4)) : null,
                paragraph('Tapping one of the app’s widgets opens it with { widget }, a share with { share, via }.'),
                code(`
OnLaunch((data) => {
    if (data.topic) navigation.push(data.topic);
    if (data.widget) navigation.push('widgets');
    if (data.share) navigation.push('sharing');
});`),
                code(`
exports["lb-phone"]:OpenApp(Config.Identifier, { topic = "launch" })`)
            ];
        }
    },

    settings: {
        title: 'Settings and theme',
        intro: 'Read the player’s phone settings and follow them as they change. Switch dark mode in Settings and come back.',
        start: () => ({ tone: 'auto', homeBar: true }),
        leave: () => {
            components.setStatusBarTone('auto');
            components.setHomeIndicatorVisible(true);
        },
        view: ({ state, set }) => {
            const settings = guide.settings;

            return [
                section('The player’s phone', [
                    infoRow({ title: 'Theme', value: settings?.display?.theme === 'dark' ? 'Dark' : 'Light' }),
                    infoRow({ title: 'Language', value: settings?.locale ?? '–' }),
                    infoRow({ title: 'Name', value: settings?.name ?? '–' }),
                    infoRow({ title: 'Clock', value: settings?.time?.twelveHourClock ? '12 hour' : '24 hour' }),
                    infoRow({ title: 'Do Not Disturb', value: settings?.doNotDisturb ? 'On' : 'Off' })
                ]),
                code(`
getSettings().then((settings) => use(settings.display.theme));
onSettingsChange((settings) => use(settings.display.theme));`),

                text('GroupHeader', 'Status bar'),
                inset([
                    node('TabSwitcher', {
                        value: state.tone,
                        onChange: (tone) => {
                            set({ tone });
                            components.setStatusBarTone(tone);
                        },
                        options: [
                            { id: 'auto', label: 'Auto' },
                            { id: 'light', label: 'Light' },
                            { id: 'dark', label: 'Dark' }
                        ]
                    })
                ]),
                node('InsetGroup', undefined, [
                    infoRow({
                        title: 'Home bar',
                        trailing: node('Toggle', {
                            checked: state.homeBar,
                            onChange: () => {
                                set({ homeBar: !state.homeBar });
                                components.setHomeIndicatorVisible(!state.homeBar);
                            }
                        })
                    })
                ]),
                paragraph('Both go back to normal when you leave this page.'),
                code(`
components.setStatusBarTone('light');
components.setHomeIndicatorVisible(false);`)
            ];
        }
    },

    'round-trip': {
        title: 'Calling Lua',
        intro: 'fetchNui sends data to a callback in your client script and waits for its answer. Use it for anything the page cannot know, like where the player is.',
        start: () => ({ result: null }),
        view: ({ state, set }) => {
            const ping = async () => {
                const startedAt = performance.now();
                const pong = await fetchNui('ping');

                if (pong) set({ result: { ...pong, took: Math.round(performance.now() - startedAt) } });
            };

            return [
                section('Try it', [
                    actionRow({ title: 'Ask Lua', onClick: ping }),
                    infoRow({ title: 'Took', value: state.result ? `${state.result.took} ms` : '–' }),
                    infoRow({ title: 'Player', value: state.result?.name ?? '–' }),
                    infoRow({ title: 'Server ID', value: state.result?.serverId ?? '–' }),
                    infoRow({ title: 'Street', value: state.result?.street ?? '–' })
                ]),
                code(`
const pong = await fetchNui('ping');`),
                code(`
RegisterNUICallback("ping", function(data, cb)
    local coords = GetEntityCoords(PlayerPedId())
    local street = GetStreetNameAtCoord(coords.x, coords.y, coords.z)

    cb({
        name = GetPlayerName(PlayerId()),
        serverId = GetPlayerServerId(PlayerId()),
        street = GetStreetNameFromHashKey(street)
    })
end)`),
                paragraph('Always call cb, even with nothing to send, or fetchNui never finishes.')
            ];
        }
    },

    'lua-messages': {
        title: 'Messages from Lua',
        intro: 'Lua can push data to your page at any time with SendCustomAppMessage. The page listens for it.',
        start: () => ({ messages: [] }),
        messages: { luaMessage: (page, message) => page.set({ messages: [{ ...message, at: new Date() }, ...page.state.messages].slice(0, 6) }) },
        view: ({ state }) => [
            section('Try it', [actionRow({ title: 'Ask Lua to write back in 2 seconds', onClick: () => fetchNui('replyLater', { seconds: 2 }) })]),
            paragraph('Or type /appguide followed by a message in the game chat.'),
            section(
                'Received',
                state.messages.length === 0 ? [infoRow({ title: 'Nothing yet' })] : state.messages.map((message) => infoRow({ title: message.text, subtitle: message.from, value: formatTime(message.at) }))
            ),
            code(`
exports["lb-phone"]:SendCustomAppMessage(Config.Identifier, {
    action = "luaMessage",
    data = { text = "Hello from Lua" }
})`),
            code(`
window.addEventListener('message', (event) => {
    if (event.data?.action === 'luaMessage') show(event.data.data);
});`)
        ]
    }
};

const currentPage = () => guide.stack[guide.stack.length - 1];

function createPage(id, params) {
    const definition = pages[id];
    const page = {
        id,
        params,
        key: guide.nextKey++,
        state: definition.start ? definition.start(params) : {},
        set: (update) => {
            Object.assign(page.state, update);
            render();
        }
    };

    return page;
}

const leavePage = (page) => pages[page.id].leave?.(page);

const navigation = {
    push: (id, params = {}) => {
        if (!pages[id]) return;

        const page = createPage(id, params);

        guide.stack.push(page);
        render();
        pages[id].enter?.(page);
    },
    pop: () => {
        if (guide.stack.length < 2) return;

        leavePage(guide.stack.pop());
        render();
    },
    reset: (id = 'home') => {
        while (guide.stack.length > 1) leavePage(guide.stack.pop());

        if (guide.stack[0].id !== id) {
            leavePage(guide.stack[0]);
            guide.stack[0] = createPage(id, {});
        }

        render();
    }
};

const resolve = (value, page) => (typeof value === 'function' ? value(page) : value);

function view() {
    const page = currentPage();
    const definition = pages[page.id];

    if (definition.bare) return box('guide', [box('topic', definition.view(page), { key: page.key })]);

    const intro = resolve(definition.intro, page);

    return box('guide', [
        box(
            'topic',
            [
                node('NavBar', { title: resolve(definition.title, page), onBack: guide.stack.length > 1 ? navigation.pop : undefined }),
                box('topic-body', [intro ? paragraph(intro) : null, ...definition.view(page)])
            ],
            { key: page.key }
        )
    ]);
}

function render() {
    if (guide.mounted) guide.mounted.update(view());
}

function matchPhoneSize() {
    try {
        const size = window.parent.getComputedStyle(window.parent.document.documentElement).fontSize;

        if (size) document.documentElement.style.fontSize = size;
    } catch {
        return;
    }
}

function applySettings(settings) {
    if (!settings) return;

    guide.settings = settings;

    if (settings.display?.theme) document.body.setAttribute('data-theme', settings.display.theme);

    requestAnimationFrame(matchPhoneSize);
    render();
}

function pageForLaunch(data) {
    const shared = data.share;

    if (shared?.type === `${appIdentifier}:tip`) return findTopic(shared.data?.topic)?.id ?? 'sharing';
    if (shared) return 'sharing';
    if (typeof data.widget === 'string') return 'widgets';

    return findTopic(data.topic)?.id ?? null;
}

function onLaunch(data) {
    guide.launches.unshift({ data, at: new Date() });

    const page = pageForLaunch(data);

    if (!page) return render();

    navigation.reset('home');
    navigation.push(page);
}

function onLuaMessage(event) {
    const action = event.data?.action;
    const page = currentPage();
    const handler = action && page && pages[page.id].messages?.[action];

    if (handler) handler(page, event.data.data);
}

function startGuide(host) {
    matchPhoneSize();
    guide.stack = [createPage('home', {})];
    guide.mounted = LBKit.mount(host, view());

    window.addEventListener('message', onLuaMessage);
    getSettings().then(applySettings);
    onSettingsChange(applySettings);

    if (typeof OnLaunch === 'function') OnLaunch(onLaunch);
}

export { startGuide };
