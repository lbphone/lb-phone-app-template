import { useEffect, useState } from '../lb/react';

const launches = [];
const launchListeners = new Set();

export function recordLaunch(data) {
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

export function useLuaMessage(action, onMessage) {
    useEffect(() => {
        const listener = (event) => {
            if (event.data?.action === action) onMessage(event.data.data);
        };

        window.addEventListener('message', listener);

        return () => window.removeEventListener('message', listener);
    }, [action]);
}

export function useLua(callback, initial, data) {
    const [value, setValue] = useState(initial);

    useEffect(() => {
        fetchNui(callback, data).then((result) => {
            if (result !== undefined && result !== null) setValue(result);
        });
    }, [callback]);

    return [value, setValue];
}

export const describeLaunch = (data) => {
    if (data.via === 'airshare') return `AirShare from ${data.sender?.name ?? 'someone nearby'}`;
    if (data.via === 'share') return 'The share sheet';
    if (typeof data.widget === 'string') return 'A home screen widget';

    return 'OpenApp or setApp';
};

export const formatTime = (date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

let currentSettings = null;
let watchingSettings = false;
const settingsListeners = new Set();

const publishSettings = (settings) => {
    currentSettings = settings;
    settingsListeners.forEach((listener) => listener(settings));
};

export function useSettings() {
    const [settings, setSettings] = useState(currentSettings);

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
        const size = window.parent.getComputedStylephoneRoot.fontSize;

        if (size) document.documentElement.style.fontSize = size;
    } catch {
        return;
    }
}
