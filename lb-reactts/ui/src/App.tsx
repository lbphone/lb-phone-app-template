import type { Navigation } from '@lbphone/components';
import React, { useEffect } from './lb/react';
import Frame from './components/Frame';
import { findTopic } from './guide/catalog';
import { matchPhoneSize, recordLaunch, useSettings } from './guide/hooks';
import { routes } from './guide/routes';
import './App.css';

const devMode = !(window as unknown as { invokeNative?: unknown }).invokeNative;

let navigation: Navigation | null = null;

const getNavigation = () => (navigation ??= window.LBKit.createNavigation(routes, 'home'));

export default function App() {
    if (devMode) {
        return (
            <div className="dev-wrapper">
                <Frame>
                    <DevNotice />
                </Frame>
            </div>
        );
    }

    return (
        <>
            <ThemeSync />
            {window.LBKit ? <Guide /> : <DevNotice />}
        </>
    );
}

function Guide() {
    const { Pages } = window.LBKit;
    const guide = getNavigation();

    useEffect(() => {
        if (typeof OnLaunch !== 'function') return;

        return OnLaunch((data) => {
            recordLaunch(data);

            const page = pageForLaunch(data);

            if (!page) return;

            guide.reset('home');
            guide.push(page);
        });
    }, []);

    return <Pages navigation={guide} className="guide" />;
}

function pageForLaunch(data: LBLaunchData) {
    const shared = data.share;

    if (shared?.type === `${appIdentifier}:tip`) {
        const topic = findTopic((shared.data as { topic?: unknown } | null)?.topic);

        return topic?.id ?? 'sharing';
    }

    if (shared) return 'sharing';
    if (typeof data.widget === 'string') return 'widgets';

    return findTopic(data.topic)?.id ?? null;
}

function ThemeSync() {
    const settings = useSettings();
    const theme = settings?.display.theme;
    const size = settings?.display.size;

    useEffect(() => {
        if (theme) document.body.setAttribute('data-theme', theme);
    }, [theme]);

    useEffect(() => {
        const frame = requestAnimationFrame(matchPhoneSize);

        return () => cancelAnimationFrame(frame);
    }, [size]);

    return null;
}

function DevNotice() {
    useEffect(() => {
        document.documentElement.style.visibility = 'visible';
        document.body.style.visibility = 'visible';
    }, []);

    return (
        <div className="dev-notice">
            <div className="dev-notice-title">App Guide</div>
            <p>The guide is drawn with LB Phone’s own components, which the phone provides at runtime.</p>
            <p>Open this app inside LB Phone to use it.</p>
        </div>
    );
}
