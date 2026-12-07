import React, { useState } from '../../lb/react';
import { useLua, useLuaMessage } from '../hooks';
import { ActionRow, ButtonRow, Code, InfoRow, Paragraph, Section, Topic } from '../Topic';

export function NotificationsPage() {
    const { GroupHeader, InsetGroup, Field } = window.LBKit;
    const [title, setTitle] = useState('Order ready');
    const [content, setContent] = useState('Your food is waiting at the counter.');

    return (
        <Topic title="Notifications" intro="Send a notification from your page or from Lua. Both show under your app’s name and icon.">
            <GroupHeader>Notification</GroupHeader>
            <InsetGroup>
                <InfoRow title="Title">
                    <Field value={title} placeholder="Title" maxLength={40} onChange={(event) => setTitle(event.target.value)} />
                </InfoRow>
                <InfoRow title="Text">
                    <Field value={content} placeholder="Text" maxLength={120} onChange={(event) => setContent(event.target.value)} />
                </InfoRow>
            </InsetGroup>
            <Section title="Send it">
                <ActionRow title="From the page" subtitle="sendNotification" onClick={() => sendNotification({ title: title || 'App Guide', content })} />
                <ActionRow title="From Lua" subtitle="exports['lb-phone']:SendNotification" onClick={() => fetchNui('notify', { title: title || 'App Guide', content })} />
                <ActionRow title="As a GTA notification" subtitle="A native, outside the phone" onClick={() => fetchNui('drawNotification', { message: content || title })} />
            </Section>
            <Code>{`
sendNotification({ title: 'Order ready', content: 'Your food is waiting.' });`}</Code>
            <Code>{`
exports["lb-phone"]:SendNotification({
    app = Config.Identifier,
    title = "Order ready",
    content = "Your food is waiting."
})`}</Code>
        </Topic>
    );
}

type TrayState = { visible: boolean; progress: number; text: string; event?: string };

export function LiveTrayPage() {
    const { GroupHeader, InsetGroup, Slider, Button } = window.LBKit;
    const [tray, setTray] = useLua<TrayState>('tray:get', { visible: false, progress: 0, text: '' });

    useLuaMessage<TrayState>('trayUpdated', setTray);

    return (
        <Topic title="Live tray" intro="A live tray sits over the status bar while something is going on, like a delivery or a timer. Lua shows it, updates it and removes it. Tap it to open it up.">
            <ButtonRow>
                <Button variant="filled" onClick={() => fetchNui('tray:show')}>
                    {tray.visible ? 'Start over' : 'Show'}
                </Button>
                <Button variant="gray" onClick={() => fetchNui('tray:text')} disabled={!tray.visible}>
                    New text
                </Button>
                <Button variant="destructive" onClick={() => fetchNui('tray:remove')} disabled={!tray.visible}>
                    Remove
                </Button>
            </ButtonRow>

            <GroupHeader>The tray now</GroupHeader>
            <InsetGroup>
                <InfoRow title="Showing" value={tray.visible ? 'Yes' : 'No'} />
                <InfoRow title="Text" value={tray.visible ? tray.text : '–'} />
                <InfoRow title="Progress" value={`${tray.progress}%`} />
                <div className="topic-slider">
                    <Slider min={0} max={100} step={5} value={tray.progress} onChange={(progress) => tray.visible && fetchNui('tray:progress', { progress })} />
                </div>
                <InfoRow title="Last event" value={tray.event ?? 'None yet'} />
            </InsetGroup>
            <Paragraph>The delivery moves on its own every second. Drag the slider to move it yourself, or tap a button in the open tray.</Paragraph>
            <Code>{`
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
exports["lb-phone"]:RemoveLiveTray(trayId)`}</Code>
        </Topic>
    );
}

type WidgetState = { counter: number; todos: string[]; game?: { label: string; value: string }[]; event?: string };

export function WidgetsPage() {
    const { GroupHeader, InsetGroup, Row, SwipeRow, Field, Button } = window.LBKit;
    const [state, setState] = useLua<WidgetState>('widgets:get', { counter: 0, todos: [] });
    const [draft, setDraft] = useState('');

    useLuaMessage<WidgetState>('widgetsUpdated', setState);

    const add = () => {
        if (!draft.trim()) return;

        fetchNui('widgets:addTodo', { label: draft.trim() });
        setDraft('');
    };

    return (
        <Topic title="Widgets" intro="This app ships three home screen widgets. Hold the home screen, tap + and find this app to add them. Change them here and watch the home screen.">
            <GroupHeader>Counter, a stat widget</GroupHeader>
            <InsetGroup>
                <InfoRow title="Count" value={state.counter} />
            </InsetGroup>
            <ButtonRow>
                <Button variant="gray" onClick={() => fetchNui('widgets:count', { by: -1 })}>
                    − 1
                </Button>
                <Button variant="filled" onClick={() => fetchNui('widgets:count', { by: 1 })}>
                    + 1
                </Button>
                <Button variant="plain" onClick={() => fetchNui('widgets:count', { reset: true })}>
                    Reset
                </Button>
            </ButtonRow>

            <GroupHeader>To-do, a list widget</GroupHeader>
            <InsetGroup>
                {state.todos.map((todo, index) => (
                    <SwipeRow key={`${index}-${todo}`} actions={[{ label: 'Done', tone: 'green', onPress: () => fetchNui('widgets:removeTodo', { index: index + 1 }) }]}>
                        <Row>
                            <Row.Content>
                                <Row.Title>{todo}</Row.Title>
                            </Row.Content>
                        </Row>
                    </SwipeRow>
                ))}
                <InfoRow title="New">
                    <Field value={draft} placeholder="Add a to-do" maxLength={30} onChange={(event) => setDraft(event.target.value)} />
                </InfoRow>
                <ActionRow title="Add" onClick={add} />
            </InsetGroup>

            <GroupHeader>In the game, a stats widget</GroupHeader>
            <InsetGroup>
                {(state.game ?? []).map((item) => (
                    <InfoRow key={item.label} title={item.label} value={item.value} />
                ))}
            </InsetGroup>
            <Paragraph>Lua sends these to the widget every 10 seconds, with nothing from the page.</Paragraph>

            <Section title="From the home screen">
                <InfoRow title="Last widget event" value={state.event ?? 'None yet'} />
            </Section>
            <Paragraph>Widget buttons run in Lua, so the home screen changes without opening the app. Tapping a widget opens the app with the launch data {'{ widget = "counter" }'}.</Paragraph>
            <Code>{`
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

exports["lb-phone"]:UpdateCustomWidget(Config.Identifier, "counter", "value", "1")`}</Code>
        </Topic>
    );
}
