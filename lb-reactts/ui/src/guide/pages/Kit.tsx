import React, { useState } from '../../lb/react';
import { CallIcon, MailIcon, MessageIcon, VideoIcon, WifiIcon } from '../icons';
import { useSettings } from '../hooks';
import { ActionRow, ButtonRow, Code, InfoRow, Paragraph, Section, Topic, say } from '../Topic';

const pictures = ['folds-dusk.webp', 'lens-iris.webp', 'lens-ocean.webp', 'silk-wine.webp'].map((file) => `https://cfx-nui-lb-phone/ui/dist/assets/img/backgrounds/default/${file}`);

export function RowsPage() {
    const { GroupHeader, InsetGroup, Row, IconTile, SwipeRow, Button } = window.LBKit;
    const startingInbox = ['Lamar: You around?', 'Pillbox: Your appointment is at 3', 'Bank: Card payment of $420'];
    const [inbox, setInbox] = useState(startingInbox);
    const [pinned, setPinned] = useState<string | null>(null);

    return (
        <Topic title="Rows and lists" intro="Rows sit in inset groups, like the phone’s Settings app. A row has a leading slot, its content and a trailing slot.">
            <GroupHeader>Rows</GroupHeader>
            <InsetGroup>
                <Row onClick={() => say('Wi-Fi', 'A row with an icon tile, a value and a chevron.')}>
                    <Row.Leading>
                        <IconTile icon={<WifiIcon />} color="blue" />
                    </Row.Leading>
                    <Row.Content>
                        <Row.Title>Wi-Fi</Row.Title>
                    </Row.Content>
                    <Row.Trailing>
                        <Row.Value>Home-5G</Row.Value>
                        <Row.Chevron />
                    </Row.Trailing>
                </Row>
                <Row>
                    <Row.Content>
                        <Row.Title>Two lines</Row.Title>
                        <Row.Subtitle>Row.Subtitle sits under the title</Row.Subtitle>
                    </Row.Content>
                </Row>
                <Row>
                    <Row.Content>
                        <Row.Title>Updates</Row.Title>
                    </Row.Content>
                    <Row.Trailing>
                        <Row.Badge>3</Row.Badge>
                        <Row.Chevron />
                    </Row.Trailing>
                </Row>
                <Row onClick={() => say('Signed out')}>
                    <Row.Content>
                        <Row.Title tone="red">Sign out</Row.Title>
                    </Row.Content>
                </Row>
            </InsetGroup>
            <Code>{`
<InsetGroup>
    <Row onClick={openWifi}>
        <Row.Leading>
            <IconTile icon={<WifiIcon />} color="blue" />
        </Row.Leading>
        <Row.Content>
            <Row.Title>Wi-Fi</Row.Title>
        </Row.Content>
        <Row.Trailing>
            <Row.Value>Home-5G</Row.Value>
            <Row.Chevron />
        </Row.Trailing>
    </Row>
</InsetGroup>`}</Code>

            <GroupHeader>Swipe a row</GroupHeader>
            <InsetGroup>
                {inbox.map((message) => (
                    <SwipeRow
                        key={message}
                        actions={[{ label: 'Delete', destructive: true, onPress: () => setInbox((list) => list.filter((item) => item !== message)) }]}
                        leadingActions={[{ label: pinned === message ? 'Unpin' : 'Pin', tone: 'orange', onPress: () => setPinned((current) => (current === message ? null : message)) }]}
                    >
                        <Row>
                            <Row.Content>
                                <Row.Title bold={pinned === message}>{message}</Row.Title>
                                {pinned === message && <Row.Subtitle>Pinned</Row.Subtitle>}
                            </Row.Content>
                        </Row>
                    </SwipeRow>
                ))}
                {inbox.length === 0 && (
                    <Row>
                        <Row.Content>
                            <Row.Title>Inbox empty</Row.Title>
                        </Row.Content>
                    </Row>
                )}
            </InsetGroup>
            {inbox.length < startingInbox.length && (
                <ButtonRow>
                    <Button variant="gray" onClick={() => setInbox(startingInbox)}>
                        Bring them back
                    </Button>
                </ButtonRow>
            )}
            <Paragraph>Swipe left to delete, swipe right to pin.</Paragraph>
            <Code>{`
<SwipeRow
    actions={[{ label: 'Delete', destructive: true, onPress: remove }]}
    leadingActions={[{ label: 'Pin', tone: 'orange', onPress: pin }]}
>
    <Row>...</Row>
</SwipeRow>`}</Code>
        </Topic>
    );
}

export function ControlsPage() {
    const { GroupHeader, InsetGroup, Row, Toggle, Slider, Selectable, Field, SearchField, TabSwitcher } = window.LBKit;
    const [airplane, setAirplane] = useState(false);
    const [brightness, setBrightness] = useState(70);
    const [period, setPeriod] = useState<'day' | 'week' | 'month'>('week');
    const [speed, setSpeed] = useState('standard');
    const [name, setName] = useState('');
    const [search, setSearch] = useState('');
    const places = ['Del Perro Pier', 'Legion Square', 'Mirror Park', 'Paleto Bay', 'Sandy Shores', 'Vinewood Hills'];
    const found = places.filter((place) => place.toLowerCase().includes(search.toLowerCase()));

    return (
        <Topic title="Controls" intro="Every control here is the phone’s own. You keep the value in your state and the control shows it.">
            <GroupHeader>Toggle and slider</GroupHeader>
            <InsetGroup>
                <InfoRow title="Airplane Mode">
                    <Toggle checked={airplane} onChange={() => setAirplane((value) => !value)} />
                </InfoRow>
                <InfoRow title="Brightness" value={`${brightness}%`} />
                <div className="topic-slider">
                    <Slider min={0} max={100} step={1} value={brightness} onChange={setBrightness} />
                </div>
            </InsetGroup>
            <Code>{`
<Toggle checked={airplane} onChange={() => setAirplane(!airplane)} />
<Slider min={0} max={100} step={1} value={brightness} onChange={setBrightness} />`}</Code>

            <GroupHeader>Tab switcher</GroupHeader>
            <div className="topic-inset">
                <TabSwitcher
                    value={period}
                    onChange={(id) => setPeriod(id as typeof period)}
                    options={[
                        { id: 'day', label: 'Day' },
                        { id: 'week', label: 'Week' },
                        { id: 'month', label: 'Month' }
                    ]}
                />
            </div>
            <Paragraph>Showing this {period}.</Paragraph>

            <GroupHeader>Pick one</GroupHeader>
            <InsetGroup>
                <Selectable title="Standard" description="2 to 3 days" selected={speed === 'standard'} onSelect={() => setSpeed('standard')} />
                <Selectable title="Express" description="Tomorrow" selected={speed === 'express'} onSelect={() => setSpeed('express')} />
                <Selectable title="Same day" description="Before 18:00" selected={speed === 'same-day'} onSelect={() => setSpeed('same-day')} />
            </InsetGroup>

            <GroupHeader>Field</GroupHeader>
            <InsetGroup>
                <InfoRow title="Name">
                    <Field value={name} placeholder="Your name" maxLength={24} onChange={(event) => setName(event.target.value)} />
                </InfoRow>
                <InfoRow title="Hello" value={name || 'stranger'} />
            </InsetGroup>

            <GroupHeader>Search</GroupHeader>
            <div className="topic-inset">
                <SearchField placeholder="Search places" onChange={(event) => setSearch(event.target.value)} />
            </div>
            <InsetGroup>
                {found.map((place) => (
                    <Row key={place}>
                        <Row.Content>
                            <Row.Title>{place}</Row.Title>
                        </Row.Content>
                    </Row>
                ))}
                {found.length === 0 && (
                    <Row>
                        <Row.Content>
                            <Row.Title>No places match</Row.Title>
                        </Row.Content>
                    </Row>
                )}
            </InsetGroup>
        </Topic>
    );
}

export function ButtonsPage() {
    const { GroupHeader, InsetGroup, Button, Sheet, PageSheet, ActionSheet, Alert, Modal, Text, ActivityIndicator, Row } = window.LBKit;
    const [open, setOpen] = useState<'sheet' | 'page' | 'actions' | 'alert' | 'modal' | null>(null);
    const [saving, setSaving] = useState(false);
    const close = () => setOpen(null);

    const save = () => {
        setSaving(true);
        setTimeout(() => setSaving(false), 1500);
    };

    return (
        <Topic title="Buttons and sheets" intro="Four button styles, and the kit’s sheets and dialogs. Each button below opens one.">
            <GroupHeader>Buttons</GroupHeader>
            <ButtonRow>
                <Button variant="filled" onClick={() => setOpen('sheet')}>
                    Sheet
                </Button>
                <Button variant="gray" onClick={() => setOpen('page')}>
                    Page sheet
                </Button>
                <Button variant="plain" onClick={() => setOpen('actions')}>
                    Action sheet
                </Button>
                <Button variant="destructive" onClick={() => setOpen('alert')}>
                    Alert
                </Button>
            </ButtonRow>
            <ButtonRow>
                <Button variant="filled" fullWidth loading={saving} onClick={save}>
                    Save with loading
                </Button>
            </ButtonRow>
            <Code>{`
<Button variant="filled" onClick={open}>Sheet</Button>
<Button variant="gray">Page sheet</Button>
<Button variant="plain">Action sheet</Button>
<Button variant="destructive">Alert</Button>
<Button variant="filled" fullWidth loading={saving}>Save</Button>`}</Code>

            <GroupHeader>More</GroupHeader>
            <InsetGroup>
                <ActionRow title="Modal" onClick={() => setOpen('modal')} />
                <InfoRow title="Activity indicator">
                    <ActivityIndicator />
                </InfoRow>
            </InsetGroup>

            <Sheet open={open === 'sheet'} onClose={close}>
                <div className="topic-sheet">
                    <Text variant="navTitle">A sheet</Text>
                    <Text variant="description">It is only as tall as what is inside it. Swipe it down or tap Done.</Text>
                    <Button variant="filled" fullWidth onClick={close}>
                        Done
                    </Button>
                </div>
            </Sheet>
            <Code>{`
<Sheet open={open} onClose={close}>
    <Text variant="navTitle">A sheet</Text>
    <Button variant="filled" fullWidth onClick={close}>Done</Button>
</Sheet>`}</Code>

            <PageSheet
                open={open === 'page'}
                onClose={close}
                title="Page sheet"
                leading={
                    <Button variant="plain" onClick={close}>
                        Cancel
                    </Button>
                }
                trailing={
                    <Button variant="plain" onClick={close}>
                        Done
                    </Button>
                }
            >
                <GroupHeader>Tall content</GroupHeader>
                <InsetGroup>
                    {['Name', 'Phone number', 'Email', 'Address'].map((label) => (
                        <Row key={label}>
                            <Row.Content>
                                <Row.Title>{label}</Row.Title>
                            </Row.Content>
                            <Row.Trailing>
                                <Row.Chevron />
                            </Row.Trailing>
                        </Row>
                    ))}
                </InsetGroup>
            </PageSheet>

            <ActionSheet
                open={open === 'actions'}
                onClose={close}
                title="Photo"
                actions={[
                    { label: 'Save to Photos', onPress: () => say('Saved') },
                    { label: 'Copy', onPress: () => say('Copied') },
                    { label: 'Delete', destructive: true, onPress: () => say('Deleted') }
                ]}
            />

            <Alert
                open={open === 'alert'}
                onClose={close}
                title="Delete this note?"
                message="It is removed from every device."
                buttons={[
                    { label: 'Cancel', variant: 'gray' },
                    { label: 'Delete', variant: 'destructive', onPress: () => say('Deleted') }
                ]}
            />

            <Modal open={open === 'modal'} onClose={close} title="Modal">
                <div className="topic-sheet">
                    <Text variant="description">A modal covers the app until it is closed.</Text>
                    <Button variant="filled" fullWidth onClick={close}>
                        Close
                    </Button>
                </div>
            </Modal>
        </Topic>
    );
}

export function NavigationPage() {
    const { useNavigation } = window.LBKit;
    const navigation = useNavigation();

    return (
        <Topic title="Navigation" intro="This whole app is one Pages component. Every topic is a route, and the back button on top comes with the navigation bar.">
            <Section title="Try it">
                <ActionRow title="Push a page" subtitle="navigation.push('nested', { depth: 1 })" onClick={() => navigation.push('nested', { depth: 1 })} />
                <InfoRow title="Pages open" value={navigation.store.value?.history.length ?? 1} />
            </Section>
            <Code>{`
const navigation = createNavigation({ home: Home, rows: RowsPage }, 'home');

function App() {
    return <Pages navigation={navigation} />;
}

function Home() {
    const navigation = useNavigation();

    return <Row onClick={() => navigation.push('rows')}>...</Row>;
}`}</Code>
            <Paragraph>A page shows a back button in its NavBar whenever there is a page to go back to. navigation.pop() goes back and navigation.reset('home') starts over.</Paragraph>
        </Topic>
    );
}

export function NestedPage({ depth = 1 }: { depth?: number }) {
    const { useNavigation } = window.LBKit;
    const navigation = useNavigation();

    return (
        <Topic title={`Page ${depth}`} intro={`Pushed with the params { depth: ${depth} }. Each page gets its params as props.`}>
            <Section title="Go on">
                <ActionRow title="Push another page" onClick={() => navigation.push('nested', { depth: depth + 1 })} />
                <ActionRow title="Go back" subtitle="navigation.pop()" onClick={() => navigation.pop()} />
                <ActionRow title="Back to the guide" subtitle="navigation.reset('home')" onClick={() => navigation.reset('home')} />
            </Section>
        </Topic>
    );
}

type ChatMessage = { id: number; sender: 'self' | 'other'; text: string };

const replies = ['Say less.', 'On my way.', 'You owe me one.', 'Meet me at the pier.'];

export function ChatPage() {
    const { ChatHeader, ChatBubble, ChatComposer, Avatar } = window.LBKit;
    const [messages, setMessages] = useState<ChatMessage[]>([
        { id: 1, sender: 'other', text: 'You still got the car?' },
        { id: 2, sender: 'self', text: 'Parked it at Legion Square' },
        { id: 3, sender: 'other', text: 'Bet. I’ll pick it up later' }
    ]);
    const [draft, setDraft] = useState('');

    const send = () => {
        const text = draft.trim();

        if (!text) return;

        setDraft('');
        setMessages((list) => [...list, { id: Date.now(), sender: 'self', text }]);
        setTimeout(() => setMessages((list) => [...list, { id: Date.now(), sender: 'other', text: replies[list.length % replies.length] }]), 900);
    };

    return (
        <Topic title="Chat" intro="The parts the phone’s Messages app is made of. Type a message and send it.">
            <div className="topic-chat">
                <ChatHeader avatar={<Avatar name="Lamar Davis" size="2.25rem" />} title="Lamar" subtitle="Online" />
                <div className="topic-chat-messages">
                    {messages.map((message, index) => (
                        <ChatBubble key={message.id} sender={message.sender} reactions={index === 1 ? [{ emoji: '👍', count: 1 }] : undefined}>
                            <div className="ui-chat-bubble-content">{message.text}</div>
                        </ChatBubble>
                    ))}
                </div>
                <ChatComposer value={draft} onChange={setDraft} onSend={send} placeholder="Message" canSend={draft.trim().length > 0} />
            </div>
            <Code>{`
<ChatHeader avatar={<Avatar name="Lamar Davis" />} title="Lamar" subtitle="Online" />
<ChatBubble sender="other">
    <div className="ui-chat-bubble-content">You still got the car?</div>
</ChatBubble>
<ChatBubble sender="self">
    <div className="ui-chat-bubble-content">Parked it at Legion Square</div>
</ChatBubble>
<ChatComposer value={draft} onChange={setDraft} onSend={send} />`}</Code>
            <Paragraph>For long chats, ChatList draws only the bubbles on screen and keeps the newest at the bottom.</Paragraph>
        </Topic>
    );
}

export function PeoplePage() {
    const { GroupHeader, InsetGroup, ProfileRow, Avatar, AvatarGroup, Card, ImageGallery, ActionButton, Text } = window.LBKit;
    const settings = useSettings();
    const [plan, setPlan] = useState('basic');

    return (
        <Topic title="People and media" intro="Profiles, avatars, cards and pictures.">
            <GroupHeader>Profile row</GroupHeader>
            <InsetGroup>
                <ProfileRow avatar={settings?.avatar} name={settings?.name ?? 'You'} info="This is you, from getSettings()" onClick={() => say(settings?.name ?? 'You')} />
            </InsetGroup>

            <GroupHeader>Avatars</GroupHeader>
            <div className="topic-inset topic-avatars">
                <Avatar name="Franklin Clinton" size="3rem" />
                <Avatar name="Lamar Davis" size="3rem" />
                <Avatar src={settings?.avatar} name={settings?.name} size="3rem" />
                <AvatarGroup names={['Franklin Clinton', 'Lamar Davis', 'Tanisha Jackson']} size="3rem" />
            </div>

            <GroupHeader>Action buttons</GroupHeader>
            <div className="topic-inset topic-actions">
                <ActionButton icon={<MessageIcon />} label="Message" onClick={() => say('Message')} />
                <ActionButton icon={<CallIcon />} label="Call" tone="green" onClick={() => say('Call')} />
                <ActionButton icon={<VideoIcon />} label="Video" onClick={() => say('Video')} />
                <ActionButton icon={<MailIcon />} label="Mail" onClick={() => say('Mail')} />
            </div>

            <GroupHeader>Cards</GroupHeader>
            <div className="topic-inset topic-cards">
                {[
                    { id: 'basic', title: 'Basic', price: '$9' },
                    { id: 'plus', title: 'Plus', price: '$19' }
                ].map((option) => (
                    <Card key={option.id} selected={plan === option.id} onClick={() => setPlan(option.id)}>
                        <div className="topic-card">
                            <Text variant="rowTitle">{option.title}</Text>
                            <Text variant="description">{option.price} a month</Text>
                        </div>
                    </Card>
                ))}
            </div>

            <GroupHeader>Image gallery</GroupHeader>
            <div className="topic-inset topic-gallery">
                <ImageGallery images={pictures} onImageClick={(index) => components.setFullscreenImage(pictures[index])} />
            </div>
            <Code>{`
<ProfileRow avatar={avatar} name="You" info="Online" />
<Avatar name="Lamar Davis" size="3rem" />
<ActionButton icon={<CallIcon />} label="Call" tone="green" />
<Card selected={plan === 'plus'} onClick={choose}>...</Card>
<ImageGallery images={urls} onImageClick={open} />`}</Code>
        </Topic>
    );
}
