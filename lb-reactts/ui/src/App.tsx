import type { ReactNode } from 'react';
import React, { useEffect, useState } from './lb/react';
import Frame from './components/Frame';
import './App.css';

type Car = {
    plate: string;
    name: string;
    location: string;
    fuel: number;
    color: IconTileColor;
    locked: boolean;
    photo?: string;
};

type View = 'garage' | 'components';
type IconTileColor = 'blue' | 'orange' | 'green' | 'red' | 'purple' | 'grey';

const paints: IconTileColor[] = ['blue', 'orange', 'green', 'red', 'purple', 'grey'];

const devMode = !(window as unknown as { invokeNative?: unknown }).invokeNative;

export default function App() {
    return <AppProvider>{window.LBKit ? <Demo /> : <DevNotice />}</AppProvider>;
}

function Demo() {
    const { TabSwitcher } = window.LBKit!;
    const [view, setView] = useState<View>('garage');

    return (
        <div className="demo">
            <div className="demo-inset demo-header">
                <div className="demo-title">{view === 'garage' ? 'Garage' : 'Components'}</div>
                <TabSwitcher
                    value={view}
                    onChange={(id) => setView(id as View)}
                    options={[
                        { id: 'garage', label: 'Garage' },
                        { id: 'components', label: 'Components' }
                    ]}
                />
            </div>
            {view === 'garage' ? <Garage /> : <Components />}
        </div>
    );
}

function Garage() {
    const { SearchField, GroupHeader, InsetGroup, Row, IconTile } = window.LBKit!;
    const [cars, setCars] = useState<Car[]>([]);
    const [search, setSearch] = useState('');
    const [openPlate, setOpenPlate] = useState<string | null>(null);

    useEffect(() => {
        fetchNui<Car[]>('getCars').then((list) => setCars(list ?? []));
        useNuiEvent<Car[]>('carsUpdated', setCars);
    }, []);

    const change = (plate: string, update: Partial<Car>) => setCars((list) => list.map((car) => (car.plate === plate ? { ...car, ...update } : car)));
    const remove = (plate: string) => {
        setOpenPlate(null);
        setCars((list) => list.filter((car) => car.plate !== plate));
    };

    const shown = cars.filter((car) => `${car.name} ${car.plate} ${car.location}`.toLowerCase().includes(search.toLowerCase()));
    const openCar = cars.find((car) => car.plate === openPlate);
    const lowOnFuel = cars.filter((car) => car.fuel < 25);

    return (
        <>
            <div className="demo-inset">
                <SearchField placeholder="Search your cars" onChange={(event) => setSearch(event.target.value)} />
            </div>

            <GroupHeader>{shown.length === 1 ? '1 car' : `${shown.length} cars`}</GroupHeader>
            <InsetGroup>
                {shown.map((car) => (
                    <Row key={car.plate} onClick={() => setOpenPlate(car.plate)}>
                        <Row.Leading>
                            <IconTile icon={<CarIcon />} color={car.color} />
                        </Row.Leading>
                        <Row.Content>
                            <Row.Title>{car.name}</Row.Title>
                            <Row.Subtitle>
                                {car.plate} · {car.location}
                            </Row.Subtitle>
                        </Row.Content>
                        <Row.Trailing>
                            <Row.Value>{car.locked ? 'Locked' : 'Open'}</Row.Value>
                            <Row.Chevron />
                        </Row.Trailing>
                    </Row>
                ))}
                {shown.length === 0 && (
                    <Row>
                        <Row.Content>
                            <Row.Title>No cars match</Row.Title>
                            <Row.Subtitle>Try another name or plate</Row.Subtitle>
                        </Row.Content>
                    </Row>
                )}
            </InsetGroup>

            <GroupHeader>Low on fuel</GroupHeader>
            <InsetGroup>
                {lowOnFuel.map((car) => (
                    <Row key={car.plate} onClick={() => setOpenPlate(car.plate)}>
                        <Row.Content>
                            <Row.Title>{car.name}</Row.Title>
                            <Row.Subtitle>{car.location}</Row.Subtitle>
                        </Row.Content>
                        <Row.Trailing>
                            <Row.Value>{car.fuel}%</Row.Value>
                        </Row.Trailing>
                    </Row>
                ))}
                {lowOnFuel.length === 0 && (
                    <Row>
                        <Row.Content>
                            <Row.Title>Every car has fuel</Row.Title>
                        </Row.Content>
                    </Row>
                )}
            </InsetGroup>
            <div className="demo-inset demo-hint">Type /refuel in the game to fill every tank. The list updates as soon as Lua sends it.</div>

            {openCar && <CarSheet car={openCar} onChange={(update) => change(openCar.plate, update)} onSell={() => remove(openCar.plate)} onClose={() => setOpenPlate(null)} />}
        </>
    );
}

function CarSheet({ car, onChange, onSell, onClose }: { car: Car; onChange: (update: Partial<Car>) => void; onSell: () => void; onClose: () => void }) {
    const { Sheet, Text, InsetGroup, Row, IconTile, Toggle } = window.LBKit!;

    const findCar = async () => {
        await fetchNui('findCar', { plate: car.plate });
        sendNotification({ title: car.name, content: `Waypoint set to ${car.location}` });
    };

    const shareKeys = () =>
        components.setContactSelector({
            onSelect: (contact) => sendNotification({ title: 'Keys shared', content: `${contact.name ?? formatPhoneNumber(contact.number)} can now drive your ${car.name}` })
        });

    const takePhoto = () =>
        useCamera((url) => onChange({ photo: url }), {
            default: { type: 'Photo', camera: 'rear' },
            permissions: { takePhoto: true, flipCamera: true, toggleFlash: true }
        });

    const paint = () =>
        components.setContextMenu({
            title: 'Paint',
            buttons: paints.map((color) => ({ title: color[0].toUpperCase() + color.slice(1), cb: () => onChange({ color }) }))
        });

    const rename = () => {
        let name = car.name;

        components.setPopUp({
            title: 'Rename car',
            input: { placeholder: car.name, minCharacters: 1, maxCharacters: 24, onChange: (value) => (name = value) },
            buttons: [{ title: 'Cancel' }, { title: 'Save', bold: true, cb: () => onChange({ name }) }]
        });
    };

    const sell = () =>
        components.setPopUp({
            title: `Sell your ${car.name}?`,
            description: 'It leaves your garage for good.',
            buttons: [{ title: 'Keep it' }, { title: 'Sell', color: 'red', bold: true, cb: onSell }]
        });

    const showMore = () =>
        components.setContextMenu({
            title: car.name,
            buttons: [
                ...(car.photo ? [{ title: 'See the photo', cb: () => components.setFullscreenImage(car.photo!) }] : []),
                { title: car.photo ? 'New photo' : 'Take a photo', cb: takePhoto },
                { title: 'Paint', cb: paint },
                { title: 'Rename', cb: rename },
                { title: 'Sell car', color: 'red', cb: sell }
            ]
        });

    return (
        <Sheet open onClose={onClose}>
            <div className="sheet-body">
                <Text variant="navTitle">{car.name}</Text>
                <InsetGroup>
                    <Row>
                        <Row.Leading>
                            <IconTile icon={<CarIcon />} color={car.color} />
                        </Row.Leading>
                        <Row.Content>
                            <Row.Title>{car.plate}</Row.Title>
                            <Row.Subtitle>{car.location}</Row.Subtitle>
                        </Row.Content>
                        <Row.Trailing>
                            <Row.Value>Fuel {car.fuel}%</Row.Value>
                        </Row.Trailing>
                    </Row>
                    <Row>
                        <Row.Content>
                            <Row.Title>Locked</Row.Title>
                        </Row.Content>
                        <Row.Trailing>
                            <Toggle checked={car.locked} onChange={() => onChange({ locked: !car.locked })} />
                        </Row.Trailing>
                    </Row>
                </InsetGroup>

                <InsetGroup>
                    <ActionRow title="Find on the map" onClick={findCar} />
                    <ActionRow title="Share keys" onClick={shareKeys} />
                    <ActionRow title="More" onClick={showMore} />
                </InsetGroup>
            </div>
        </Sheet>
    );
}

function CarIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 16v-3l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 8l2 5v3a1 1 0 0 1-1 1h-1M3 16a1 1 0 0 0 1 1h1M9 17h6M3 13h18" />
            <circle cx="7" cy="17" r="2" />
            <circle cx="17" cy="17" r="2" />
        </svg>
    );
}

function Components() {
    const { GroupHeader, InsetGroup, Row, Button, Toggle, Slider, Selectable, Field, Sheet, ActionSheet } = window.LBKit!;
    const [airplane, setAirplane] = useState(false);
    const [volume, setVolume] = useState(60);
    const [plan, setPlan] = useState<'weekly' | 'monthly'>('weekly');
    const [notification, setNotification] = useState('Hello from my app!');
    const [sheetOpen, setSheetOpen] = useState(false);
    const [actionsOpen, setActionsOpen] = useState(false);

    return (
        <>
            <GroupHeader>Controls</GroupHeader>
            <InsetGroup>
                <Row>
                    <Row.Content>
                        <Row.Title>Airplane Mode</Row.Title>
                    </Row.Content>
                    <Row.Trailing>
                        <Toggle checked={airplane} onChange={() => setAirplane((value) => !value)} />
                    </Row.Trailing>
                </Row>
                <Row>
                    <Row.Content>
                        <Row.Title>Volume</Row.Title>
                    </Row.Content>
                    <Row.Trailing>
                        <Row.Value>{volume}%</Row.Value>
                    </Row.Trailing>
                </Row>
                <div className="demo-slider">
                    <Slider min={0} max={100} step={1} value={volume} onChange={setVolume} />
                </div>
            </InsetGroup>

            <GroupHeader>Choice</GroupHeader>
            <InsetGroup>
                <Selectable title="Weekly" description="Billed every week" selected={plan === 'weekly'} onSelect={() => setPlan('weekly')} />
                <Selectable title="Monthly" description="Billed every month" selected={plan === 'monthly'} onSelect={() => setPlan('monthly')} />
            </InsetGroup>

            <GroupHeader>Buttons</GroupHeader>
            <div className="demo-inset demo-buttons">
                <Button variant="filled" onClick={() => setSheetOpen(true)}>
                    Sheet
                </Button>
                <Button variant="gray" onClick={() => setActionsOpen(true)}>
                    Action sheet
                </Button>
                <Button variant="plain" onClick={() => setApp('Settings')}>
                    Open Settings
                </Button>
                <Button variant="destructive" onClick={() => show('Destructive', 'Use it for actions that delete something.')}>
                    Destructive
                </Button>
            </div>

            <GroupHeader>Phone components</GroupHeader>
            <InsetGroup>
                <ActionRow title="Pop-up" onClick={showPopUp} />
                <ActionRow title="Pop-up with a text field" onClick={showInputPopUp} />
                <ActionRow title="Context menu" onClick={showContextMenu} />
                <ActionRow title="Camera" onClick={openCamera} />
                <ActionRow title="Gallery" onClick={pickFromGallery} />
                <ActionRow title="Contact picker" onClick={pickContact} />
                <ActionRow title="Colour picker" onClick={pickColor} />
                <ActionRow title="Emoji picker" onClick={pickEmoji} />
                <ActionRow title="GIF picker" onClick={pickGif} />
                <ActionRow title="Song picker" onClick={pickSong} />
            </InsetGroup>

            <GroupHeader>Notifications</GroupHeader>
            <InsetGroup>
                <div className="demo-field">
                    <Field value={notification} placeholder="Notification text" onChange={(event) => setNotification(event.target.value)} />
                </div>
                <ActionRow title="Send phone notification" onClick={() => sendNotification({ title: 'Garage', content: notification || 'Hello!' })} />
                <ActionRow title="Draw GTA notification" onClick={() => fetchNui('drawNotification', { message: notification })} />
            </InsetGroup>

            <Sheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
                <GroupHeader>A sheet</GroupHeader>
                <InsetGroup>
                    <Row>
                        <Row.Content>
                            <Row.Title>Put any component in here</Row.Title>
                            <Row.Subtitle>Swipe down or tap Done to close it</Row.Subtitle>
                        </Row.Content>
                    </Row>
                </InsetGroup>
                <div className="demo-inset">
                    <Button variant="filled" fullWidth onClick={() => setSheetOpen(false)}>
                        Done
                    </Button>
                </div>
            </Sheet>

            <ActionSheet
                open={actionsOpen}
                onClose={() => setActionsOpen(false)}
                title="Share to"
                actions={[
                    { label: 'Copy link', onPress: () => show('Copied') },
                    { label: 'Delete', destructive: true, onPress: () => show('Deleted') }
                ]}
            />
        </>
    );
}

function ActionRow({ title, onClick }: { title: string; onClick: () => void }) {
    const { Row } = window.LBKit!;

    return (
        <Row onClick={onClick}>
            <Row.Content>
                <Row.Title>{title}</Row.Title>
            </Row.Content>
            <Row.Trailing>
                <Row.Chevron />
            </Row.Trailing>
        </Row>
    );
}

const show = (title: string, description?: string) => components.setPopUp({ title, description, buttons: [{ title: 'OK', bold: true }] });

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

const pickContact = () =>
    components.setContactSelector({
        onSelect: (contact) => show(contact.name ?? 'Contact', formatPhoneNumber(contact.number))
    });

const pickColor = () =>
    components.setColorPicker({
        defaultColor: '#0a84ff',
        onClose: (color) => show('Colour picked', color)
    });

const pickEmoji = () =>
    components.setEmojiPickerVisible({
        onSelect: (emoji) => show('Emoji picked', emoji?.emoji)
    });

const pickGif = () =>
    components.setGifPickerVisible({
        onSelect: (gif) => components.setFullscreenImage(gif)
    });

const pickSong = () =>
    components.setMusicSelector({
        onSelect: (song) => show(song.title, song.artist)
    });

function DevNotice() {
    return (
        <div className="dev-notice">
            <div className="demo-title">Garage</div>
            <p>The LB Phone UI kit is provided by the phone at runtime.</p>
            <p>Launch this app inside LB Phone to preview the components.</p>
        </div>
    );
}

function AppProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        if (devMode) {
            document.documentElement.style.visibility = 'visible';
            document.body.style.visibility = 'visible';
            return;
        }
        getSettings().then((current) => document.body.setAttribute('data-theme', current.display.theme));
        onSettingsChange((current) => document.body.setAttribute('data-theme', current.display.theme));
    }, []);

    if (!devMode) return <>{children}</>;

    return (
        <div className="dev-wrapper">
            <Frame>{children}</Frame>
        </div>
    );
}
