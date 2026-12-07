import React, { useEffect, useState } from '../../lb/react';
import { findTopic } from '../catalog';
import { describeLaunch, formatTime, useLaunches, useSettings } from '../hooks';
import { ActionRow, Code, InfoRow, Paragraph, Section, Topic, say } from '../Topic';

const shareable = ['live-tray', 'widgets', 'chat', 'sharing'];

const shareTopic = (id: string) => {
    const topic = findTopic(id)!;

    Share({
        type: 'tip',
        data: { topic: topic.id },
        preview: { title: topic.title, subtitle: 'App Guide' },
        text: `${topic.title}: ${topic.summary}`,
        buttons: [{ title: 'Copy the title', cb: () => say('Copied', topic.title) }]
    });
};

export function SharingPage() {
    const launches = useLaunches();
    const latest = launches[0];
    const received = launches.find((launch) => launch.data.share);
    const canShare = typeof Share === 'function';

    const chooseTopic = () =>
        components.setContextMenu({
            title: 'Share a page',
            buttons: shareable.map((id) => ({ title: findTopic(id)!.title, cb: () => shareTopic(id) }))
        });

    return (
        <Topic title="Sharing and AirShare" intro="Share your own content to other apps, or to a phone within 10 metres with AirShare. The app that receives it opens with launch data.">
            <Section title="How this app was opened">
                {latest ? (
                    <>
                        <InfoRow title="From" value={describeLaunch(latest.data)} />
                        <InfoRow title="At" value={formatTime(latest.at)} />
                        {latest.data.share && <InfoRow title="Type" value={latest.data.share.type} />}
                    </>
                ) : (
                    <InfoRow title="From" subtitle="No launch data yet" value="Its icon" />
                )}
            </Section>

            <Section title="Share">
                <ActionRow title="Share a guide page" subtitle="Your own type, with a preview" onClick={chooseTopic} />
                <ActionRow title="Share a location" subtitle="The built-in location type" onClick={() => Share({ type: 'location', data: { name: 'Legion Square', x: 195.0, y: -933.0 } })} />
                <ActionRow title="Share a note" subtitle="The built-in note type" onClick={() => Share({ type: 'note', data: { title: 'App Guide', content: 'Shared from the App Guide template.' } })} />
            </Section>
            {!canShare && <Paragraph>Sharing needs lb-phone 3.0 or newer.</Paragraph>}
            <Paragraph>Pick a phone in the AirShare row to send a guide page to a player nearby. Their phone opens this app on that page.</Paragraph>
            <Code>{`
Share({
    type: 'tip',
    data: { topic: 'live-tray' },
    preview: { title: 'Live tray', subtitle: 'App Guide' },
    text: 'Live tray: live activity over the status bar'
});`}</Code>

            <Section title="Receive">
                <InfoRow title="Last received" value={received ? received.data.share!.type : 'Nothing yet'} />
            </Section>
            {received && <Code>{JSON.stringify(received.data.share, null, 4)}</Code>}
            <Paragraph>This app accepts photos, locations and notes. Share one from Photos, Maps or Notes, pick this app, and it opens here with what you shared.</Paragraph>
            <Code>{`
exports["lb-phone"]:AddCustomApp({
    ...
    share = {
        accepts = { "image", "location", "note", Config.Identifier .. ":tip" },
        label = "Open in App Guide"
    }
})`}</Code>
        </Topic>
    );
}

const examplePicture = 'https://cfx-nui-lb-phone/ui/dist/assets/img/backgrounds/default/lens-ocean.webp';

export function OpenAppsPage() {
    return (
        <Topic title="Open other apps" intro="Open any app on the phone. The compose screens can be filled in for the player, and nothing is sent until they send it.">
            <Section title="Open">
                <ActionRow title="Settings" subtitle="setApp('Settings')" onClick={() => setApp('Settings')} />
                <ActionRow title="A new message" subtitle="Messages, NewMessage" onClick={() => setApp({ name: 'Messages', data: { view: 'NewMessage', text: 'Sent from the App Guide' } })} />
                <ActionRow title="A new mail" subtitle="Mail, NewMail" onClick={() => setApp({ name: 'Mail', data: { view: 'NewMail', subject: 'Hello', text: 'Written in the App Guide' } })} />
                <ActionRow title="A new post on Birdy" subtitle="Twitter, NewPost" onClick={() => setApp({ name: 'Twitter', data: { view: 'NewPost', text: 'Trying the App Guide' } })} />
                <ActionRow
                    title="A new post on InstaPic"
                    subtitle="Instagram, NewPost"
                    onClick={() => setApp({ name: 'Instagram', data: { view: 'NewPost', attachments: [examplePicture], caption: 'Shared from the App Guide', location: 'Los Santos' } })}
                />
            </Section>
            <Code>{`
setApp({
    name: 'Messages',
    data: { view: 'NewMessage', recipients: ['5551234'], text: 'On my way' }
});`}</Code>
            <Code>{`
exports["lb-phone"]:OpenApp("Mail", {
    view = "NewMail",
    recipient = "john@example.com",
    subject = "Invoice"
})`}</Code>
        </Topic>
    );
}

export function LaunchPage() {
    const launches = useLaunches();
    const latest = launches[0];

    return (
        <Topic title="Launch data" intro="When your app is opened with data, OnLaunch hands it to you, whether the app was closed or already open. This app uses it to open the right page.">
            <Section title="Try it">
                <ActionRow title="Reopen on the Widgets page" subtitle="setApp with your own identifier" onClick={() => setApp({ name: appIdentifier, data: { topic: 'widgets' } })} />
                <ActionRow title="Let Lua open this page" subtitle="exports['lb-phone']:OpenApp" onClick={() => fetchNui('openApp', { topic: 'launch' })} />
            </Section>

            <Section title="This session">
                {launches.length === 0 && <InfoRow title="No launch data yet" />}
                {launches.slice(0, 5).map((launch, index) => (
                    <InfoRow key={index} title={describeLaunch(launch.data)} value={formatTime(launch.at)} />
                ))}
            </Section>
            {latest && <Code>{JSON.stringify(latest.data, null, 4)}</Code>}
            <Paragraph>Tapping one of the app’s widgets opens it with {'{ widget }'}, a share with {'{ share, via }'}.</Paragraph>
            <Code>{`
OnLaunch((data) => {
    if (data.topic) navigation.push(data.topic);
    if (data.widget) navigation.push('widgets');
    if (data.share) navigation.push('sharing');
});`}</Code>
            <Code>{`
exports["lb-phone"]:OpenApp(Config.Identifier, { topic = "launch" })`}</Code>
        </Topic>
    );
}

export function SettingsPage() {
    const { GroupHeader, InsetGroup, TabSwitcher, Toggle } = window.LBKit;
    const settings = useSettings();
    const [tone, setTone] = useState<'auto' | 'light' | 'dark'>('auto');
    const [homeBar, setHomeBar] = useState(true);

    useEffect(
        () => () => {
            components.setStatusBarTone('auto');
            components.setHomeIndicatorVisible(true);
        },
        []
    );

    const changeTone = (next: 'auto' | 'light' | 'dark') => {
        setTone(next);
        components.setStatusBarTone(next);
    };

    const toggleHomeBar = () => {
        setHomeBar(!homeBar);
        components.setHomeIndicatorVisible(!homeBar);
    };

    return (
        <Topic title="Settings and theme" intro="Read the player’s phone settings and follow them as they change. Switch dark mode in Settings and come back.">
            <Section title="The player’s phone">
                <InfoRow title="Theme" value={settings?.display.theme === 'dark' ? 'Dark' : 'Light'} />
                <InfoRow title="Language" value={settings?.locale ?? '–'} />
                <InfoRow title="Name" value={settings?.name ?? '–'} />
                <InfoRow title="Clock" value={settings?.time?.twelveHourClock ? '12 hour' : '24 hour'} />
                <InfoRow title="Do Not Disturb" value={settings?.doNotDisturb ? 'On' : 'Off'} />
            </Section>
            <Code>{`
getSettings().then((settings) => use(settings.display.theme));
onSettingsChange((settings) => use(settings.display.theme));`}</Code>

            <GroupHeader>Status bar</GroupHeader>
            <div className="topic-inset">
                <TabSwitcher
                    value={tone}
                    onChange={changeTone}
                    options={[
                        { id: 'auto', label: 'Auto' },
                        { id: 'light', label: 'Light' },
                        { id: 'dark', label: 'Dark' }
                    ]}
                />
            </div>
            <InsetGroup>
                <InfoRow title="Home bar">
                    <Toggle checked={homeBar} onChange={toggleHomeBar} />
                </InfoRow>
            </InsetGroup>
            <Paragraph>Both go back to normal when you leave this page.</Paragraph>
            <Code>{`
components.setStatusBarTone('light');
components.setHomeIndicatorVisible(false);`}</Code>
        </Topic>
    );
}
