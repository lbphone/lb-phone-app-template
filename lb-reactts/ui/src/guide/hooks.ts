import { useEffect, useState } from '../lb/react';

export type LaunchRecord = { data: LBLaunchData; at: Date };

const launches: LaunchRecord[] = [];
const launchListeners = new Set<() => void>();

export function recordLaunch(data: LBLaunchData) {
    launches.unshift({ data, at: new Date() });
    launchListeners.forEach((listener) => listener());
}

export function useLaunches() {
    const [, setVersion] = useState(0);

    useEffect(() => {
        const listener = () => setVersion((version) => version + 1);

        launchListeners.add(listener);

        return () => {
            launchListeners.delete(listener);
        };
    }, []);

    return launches;
}

export function useLuaMessage<T>(action: string, onMessage: (data: T) => void) {
    useEffect(() => {
        const listener = (event: MessageEvent) => {
            if (event.data?.action === action) onMessage(event.data.data);
        };

        window.addEventListener('message', listener);

        return () => window.removeEventListener('message', listener);
    }, [action]);
}

export function useLua<T>(callback: string, initial: T, data?: unknown) {
    const [value, setValue] = useState<T>(initial);

    useEffect(() => {
        fetchNui<T>(callback, data).then((result) => {
            if (result !== undefined && result !== null) setValue(result);
        });
    }, [callback]);

    return [value, setValue] as const;
}

export const describeLaunch = (data: LBLaunchData) => {
    if (data.via === 'airshare') return `AirShare from ${data.sender?.name ?? 'someone nearby'}`;
    if (data.via === 'share') return 'The share sheet';
    if (typeof data.widget === 'string') return 'A home screen widget';

    return 'OpenApp or setApp';
};

export const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export type PhoneSettings = Awaited<ReturnType<typeof getSettings>>;

let currentSettings: PhoneSettings | null = null;
let watchingSettings = false;
const settingsListeners = new Set<(settings: PhoneSettings) => void>();

const publishSettings = (settings: PhoneSettings) => {
    currentSettings = settings;
    settingsListeners.forEach((listener) => listener(settings));
};

export function useSettings() {
    const [settings, setSettings] = useState<PhoneSettings | null>(currentSettings);

    useEffect(() => {
        settingsListeners.add(setSettings);

        if (!watchingSettings) {
            watchingSettings = true;
            getSettings().then(publishSettings);
            onSettingsChange(publishSettings);
        }

        return () => {
            settingsListeners.delete(setSettings);
        };
    }, []);

    return settings;
}

export function matchPhoneSize() {
    try {
        const phoneRoot = window.parent.document.documentElement;
        const size = window.parent.getComputedStyle(phoneRoot).fontSize;

        if (size) document.documentElement.style.fontSize = size;
    } catch {
        return;
    }
}
