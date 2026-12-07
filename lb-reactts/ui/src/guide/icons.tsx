import type { ReactNode } from 'react';
import React from '../lb/react';

function Icon({ children }: { children: ReactNode }) {
    return (
        <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {children}
        </svg>
    );
}

const path = (d: string) => () => (
    <Icon>
        <path d={d} />
    </Icon>
);

export const RowsIcon = path('M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01');
export const NavigationIcon = path('M9 5l7 7-7 7');
export const ChatIcon = path('M20 11.5a8 8 0 0 1-11.6 7.2L4 20l1.3-4.2A8 8 0 1 1 20 11.5z');
export const PeopleIcon = path('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0');
export const PopUpIcon = path('M4 5h16v11H9l-5 4z');
export const PickersIcon = path('M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z');
export const CallIcon = path('M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z');
export const BellIcon = path('M6 16v-5a6 6 0 1 1 12 0v5l2 2H4zM10 21h4');
export const WidgetsIcon = path('M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z');
export const ShareIcon = path('M12 3v12M7.5 7.5L12 3l4.5 4.5M5 13v7h14v-7');
export const OpenAppIcon = path('M14 4h6v6M20 4l-9 9M18 14v6H4V6h6');
export const LaunchIcon = path('M8 5v14l11-7z');
export const RoundTripIcon = path('M4 8h14l-3.5-3.5M20 16H6l3.5 3.5');
export const InboxIcon = path('M3 13h5l2 3h4l2-3h5M5.5 5h13L21 13v6H3v-6z');
export const MessageIcon = path('M4 5h16v11H8l-4 4z');
export const VideoIcon = path('M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5');
export const MailIcon = path('M3 6h18v12H3zM3 6l9 7 9-7');

export const ControlsIcon = () => (
    <Icon>
        <path d="M7 7h10a5 5 0 0 1 0 10H7A5 5 0 0 1 7 7z" />
        <circle cx="16" cy="12" r="2.5" />
    </Icon>
);

export const SheetIcon = () => (
    <Icon>
        <path d="M4 4h16v16H4z" />
        <path d="M4 12h16M10 15.5h4" />
    </Icon>
);

export const CameraIcon = () => (
    <Icon>
        <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
        <circle cx="12" cy="13" r="3.5" />
    </Icon>
);

export const TrayIcon = () => (
    <Icon>
        <path d="M7 4h10a3 3 0 0 1 0 6H7a3 3 0 0 1 0-6z" />
        <path d="M5 15h14M5 19h9" />
    </Icon>
);

export const SettingsIcon = () => (
    <Icon>
        <path d="M4 7h9M19 7h1M4 17h3M13 17h7" />
        <circle cx="16" cy="7" r="2.5" />
        <circle cx="10" cy="17" r="2.5" />
    </Icon>
);

export const WifiIcon = path('M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01');
