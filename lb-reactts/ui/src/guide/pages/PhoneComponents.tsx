import React, { useState } from '../../lb/react';
import { CallIcon, PeopleIcon, VideoIcon } from '../icons';
import { ActionRow, ButtonRow, Code, InfoRow, Paragraph, Section, Topic } from '../Topic';

export function PopUpsPage() {
    const [answer, setAnswer] = useState('Nothing yet');

    const twoButtons = () =>
        components.setPopUp({
            title: 'Save changes?',
            description: 'Your edits stay on this phone.',
            buttons: [
                { title: 'Cancel', cb: () => setAnswer('Cancel') },
                { title: 'Save', bold: true, cb: () => setAnswer('Save') }
            ]
        });

    const withField = () => {
        let name = '';

        components.setPopUp({
            title: 'New folder',
            description: 'Give the folder a name.',
            input: { placeholder: 'Name', minCharacters: 1, maxCharacters: 24, onChange: (value) => (name = value) },
            buttons: [{ title: 'Cancel' }, { title: 'Create', bold: true, cb: () => setAnswer(`Folder “${name}”`) }]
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
            buttons: [{ title: 'Cancel' }, { title: 'Sign in', bold: true, cb: () => setAnswer(`${login.user || 'nobody'} with code ${login.code || 'none'}`) }]
        });
    };

    const stacked = () =>
        components.setPopUp({
            title: 'Leave the group?',
            vertical: true,
            buttons: [
                { title: 'Leave', color: 'red', cb: () => setAnswer('Leave') },
                { title: 'Mute instead', cb: () => setAnswer('Mute instead') },
                { title: 'Cancel', bold: true, cb: () => setAnswer('Cancel') }
            ]
        });

    const contextMenu = () =>
        components.setContextMenu({
            title: 'Photo',
            buttons: [
                { title: 'Share', cb: () => setAnswer('Share') },
                { title: 'Duplicate', cb: () => setAnswer('Duplicate') },
                { title: 'Delete', color: 'red', cb: () => setAnswer('Delete') }
            ]
        });

    return (
        <Topic title="Pop-ups and menus" intro="The phone draws these over your app, the same way its own apps do. A button’s cb runs when it is pressed.">
            <Section title="Pop-ups">
                <ActionRow title="Two buttons" onClick={twoButtons} />
                <ActionRow title="With a text field" onClick={withField} />
                <ActionRow title="With two fields" onClick={withFields} />
                <ActionRow title="Stacked buttons" onClick={stacked} />
            </Section>
            <Section title="Menus">
                <ActionRow title="Context menu" onClick={contextMenu} />
            </Section>
            <Section title="Result">
                <InfoRow title="You chose" value={answer} />
            </Section>
            <Code>{`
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
});`}</Code>
        </Topic>
    );
}

type Picked = { photo?: string; contact?: string; color?: string; emoji?: string; gif?: string; song?: string };

export function PickersPage() {
    const [picked, setPicked] = useState<Picked>({});
    const pick = (update: Picked) => setPicked((current) => ({ ...current, ...update }));
    const image = picked.gif ?? picked.photo;

    const pickPhoto = () =>
        components.setGallery({
            includeImages: true,
            onSelect: (data) => {
                const photo = Array.isArray(data) ? data[0] : data;

                if (photo?.src) pick({ photo: photo.src, gif: undefined });
            }
        });

    return (
        <Topic title="Pickers" intro="Ask the player to choose something from their phone. What they pick comes back to your callback.">
            <Section title="Pick">
                <ActionRow title="A photo" value={picked.photo ? 'Picked' : undefined} onClick={pickPhoto} />
                <ActionRow title="A contact" value={picked.contact} onClick={() => components.setContactSelector({ onSelect: (contact) => pick({ contact: contact.name ?? formatPhoneNumber(contact.number) }) })} />
                <ActionRow
                    title="A colour"
                    value={picked.color && <span className="topic-swatch" style={{ background: picked.color }} />}
                    onClick={() => components.setColorPicker({ defaultColor: picked.color ?? '#0a84ff', onClose: (color) => pick({ color }) })}
                />
                <ActionRow title="An emoji" value={picked.emoji} onClick={() => components.setEmojiPickerVisible({ onSelect: (emoji) => pick({ emoji: emoji?.emoji }) })} />
                <ActionRow title="A GIF" value={picked.gif ? 'Picked' : undefined} onClick={() => components.setGifPickerVisible({ onSelect: (gif) => pick({ gif }) })} />
                <ActionRow title="A song" value={picked.song} onClick={() => components.setMusicSelector({ onSelect: (song) => pick({ song: song.title }) })} />
            </Section>
            {image && (
                <div className="topic-inset">
                    <img className="topic-picture" src={image} alt="" onClick={() => components.setFullscreenImage(image)} />
                </div>
            )}
            <Code>{`
components.setGallery({ includeImages: true, onSelect: (photo) => use(photo.src) });
components.setContactSelector({ onSelect: (contact) => use(contact.number) });
components.setColorPicker({ defaultColor: '#0a84ff', onClose: use });
components.setEmojiPickerVisible({ onSelect: (emoji) => use(emoji.emoji) });
components.setGifPickerVisible({ onSelect: use });
components.setMusicSelector({ onSelect: (song) => use(song.src) });
components.setFullscreenImage(url);`}</Code>
        </Topic>
    );
}

export function CameraPage() {
    const { GroupHeader, InsetGroup, Selectable, Toggle, TabSwitcher, Button } = window.LBKit;
    const [type, setType] = useState<'Photo' | 'Video'>('Photo');
    const [camera, setCamera] = useState<'rear' | 'front'>('rear');
    const [saveToGallery, setSaveToGallery] = useState(false);
    const [result, setResult] = useState<{ url: string; type: 'Photo' | 'Video' } | null>(null);

    const open = () =>
        useCamera((url) => url && setResult({ url, type }), {
            default: { type, camera },
            permissions: { takePhoto: type === 'Photo', takeVideo: type === 'Video', flipCamera: true, toggleFlash: true },
            saveToGallery
        });

    return (
        <Topic title="Camera" intro="Opens the phone camera on top of your app and hands you a link to what was taken.">
            <GroupHeader>Take</GroupHeader>
            <InsetGroup>
                <Selectable title="Photo" selected={type === 'Photo'} onSelect={() => setType('Photo')} />
                <Selectable title="Video" selected={type === 'Video'} onSelect={() => setType('Video')} />
            </InsetGroup>
            <GroupHeader>Camera</GroupHeader>
            <div className="topic-inset">
                <TabSwitcher
                    value={camera}
                    onChange={(id) => setCamera(id as typeof camera)}
                    options={[
                        { id: 'rear', label: 'Rear' },
                        { id: 'front', label: 'Front' }
                    ]}
                />
            </div>
            <InsetGroup>
                <InfoRow title="Save to Photos">
                    <Toggle checked={saveToGallery} onChange={() => setSaveToGallery((value) => !value)} />
                </InfoRow>
            </InsetGroup>
            <ButtonRow>
                <Button variant="filled" fullWidth onClick={open}>
                    Open the camera
                </Button>
            </ButtonRow>
            {result && (
                <div className="topic-inset">
                    {result.type === 'Video' ? (
                        <video className="topic-picture" src={result.url} controls />
                    ) : (
                        <img className="topic-picture" src={result.url} alt="" onClick={() => components.setFullscreenImage(result.url)} />
                    )}
                </div>
            )}
            <Code>{`
useCamera((url) => show(url), {
    default: { type: 'Photo', camera: 'rear' },
    permissions: { takePhoto: true, flipCamera: true, toggleFlash: true },
    saveToGallery: false
});`}</Code>
        </Topic>
    );
}

type Person = { name: string; number: string; avatar?: string };

export function CallsPage() {
    const { GroupHeader, InsetGroup, ProfileRow, ActionButton, DialPad } = window.LBKit;
    const [person, setPerson] = useState<Person | null>(null);
    const [dialed, setDialed] = useState('');

    const choose = () => components.setContactSelector({ onSelect: (contact) => setPerson({ name: contact.name ?? formatPhoneNumber(contact.number), number: contact.number, avatar: contact.avatar }) });

    return (
        <Topic title="Contact card and calls" intro="Pick someone, then open their contact card or call them. The dial pad at the bottom calls any number.">
            <GroupHeader>Contact</GroupHeader>
            <InsetGroup>
                {person ? <ProfileRow avatar={person.avatar} name={person.name} info={formatPhoneNumber(person.number)} onClick={choose} /> : <ActionRow title="Choose a contact" onClick={choose} />}
            </InsetGroup>
            {person && (
                <div className="topic-inset topic-actions">
                    <ActionButton icon={<PeopleIcon />} label="Card" onClick={() => setContactModal(person.number)} />
                    <ActionButton icon={<CallIcon />} label="Call" tone="green" onClick={() => createCall({ number: person.number })} />
                    <ActionButton icon={<VideoIcon />} label="Video" onClick={() => createCall({ number: person.number, videoCall: true })} />
                </div>
            )}
            <Code>{`
setContactModal(number);
createCall({ number });
createCall({ number, videoCall: true });`}</Code>

            <GroupHeader>Dial pad</GroupHeader>
            <div className="topic-dialpad">
                <DialPad
                    value={dialed}
                    onKeyDown={(key) => setDialed((value) => (value + key).slice(0, 15))}
                    onDelete={() => setDialed((value) => value.slice(0, -1))}
                    onCall={() => dialed && createCall({ number: dialed })}
                    callDisabled={!dialed}
                />
            </div>
            <Paragraph>Calls made here are real calls, the same as from the Phone app.</Paragraph>
        </Topic>
    );
}
