import React, { useState } from '../../lb/react';
import { formatTime, useLuaMessage } from '../hooks';
import { ActionRow, Code, InfoRow, Paragraph, Section, Topic } from '../Topic';

type Pong = { name: string; serverId: number; street: string };

export function RoundTripPage() {
    const [result, setResult] = useState<(Pong & { took: number }) | null>(null);

    const ping = async () => {
        const startedAt = performance.now();
        const pong = await fetchNui<Pong>('ping');

        if (pong) setResult({ ...pong, took: Math.round(performance.now() - startedAt) });
    };

    return (
        <Topic title="Calling Lua" intro="fetchNui sends data to a callback in your client script and waits for its answer. Use it for anything the page cannot know, like where the player is.">
            <Section title="Try it">
                <ActionRow title="Ask Lua" onClick={ping} />
                <InfoRow title="Took" value={result ? `${result.took} ms` : '–'} />
                <InfoRow title="Player" value={result?.name ?? '–'} />
                <InfoRow title="Server ID" value={result?.serverId ?? '–'} />
                <InfoRow title="Street" value={result?.street ?? '–'} />
            </Section>
            <Code>{`
const pong = await fetchNui('ping');`}</Code>
            <Code>{`
RegisterNUICallback("ping", function(data, cb)
    local coords = GetEntityCoords(PlayerPedId())
    local street = GetStreetNameAtCoord(coords.x, coords.y, coords.z)

    cb({
        name = GetPlayerName(PlayerId()),
        serverId = GetPlayerServerId(PlayerId()),
        street = GetStreetNameFromHashKey(street)
    })
end)`}</Code>
            <Paragraph>Always call cb, even with nothing to send, or fetchNui never finishes.</Paragraph>
        </Topic>
    );
}

type LuaMessage = { text: string; from: string };

export function LuaMessagesPage() {
    const [messages, setMessages] = useState<(LuaMessage & { at: Date })[]>([]);

    useLuaMessage<LuaMessage>('luaMessage', (message) => setMessages((list) => [{ ...message, at: new Date() }, ...list].slice(0, 6)));

    return (
        <Topic title="Messages from Lua" intro="Lua can push data to your page at any time with SendCustomAppMessage. The page listens for it.">
            <Section title="Try it">
                <ActionRow title="Ask Lua to write back in 2 seconds" onClick={() => fetchNui('replyLater', { seconds: 2 })} />
            </Section>
            <Paragraph>Or type /appguide followed by a message in the game chat.</Paragraph>
            <Section title="Received">
                {messages.length === 0 && <InfoRow title="Nothing yet" />}
                {messages.map((message, index) => (
                    <InfoRow key={index} title={message.text} subtitle={message.from} value={formatTime(message.at)} />
                ))}
            </Section>
            <Code>{`
exports["lb-phone"]:SendCustomAppMessage(Config.Identifier, {
    action = "luaMessage",
    data = { text = "Hello from Lua" }
})`}</Code>
            <Code>{`
window.addEventListener('message', (event) => {
    if (event.data?.action === 'luaMessage') show(event.data.data);
});`}</Code>
        </Topic>
    );
}
