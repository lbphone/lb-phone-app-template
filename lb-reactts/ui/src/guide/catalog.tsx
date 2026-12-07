import type { IconTileColor } from '@lbphone/components';
import type { ComponentType } from 'react';
import * as Icons from './icons';

export type TopicGroup = 'kit' | 'components' | 'features' | 'lua';

export type Topic = {
    id: string;
    title: string;
    summary: string;
    group: TopicGroup;
    color: IconTileColor;
    icon: ComponentType;
};

export const groups: { id: TopicGroup; title: string }[] = [
    { id: 'kit', title: 'UI kit' },
    { id: 'components', title: 'Phone components' },
    { id: 'features', title: 'Phone features' },
    { id: 'lua', title: 'Lua and the page' }
];

export const topics: Topic[] = [
    { id: 'rows', title: 'Rows and lists', summary: 'Rows, inset groups, swipe actions and badges', group: 'kit', color: 'blue', icon: Icons.RowsIcon },
    { id: 'controls', title: 'Controls', summary: 'Toggles, sliders, choices, fields and search', group: 'kit', color: 'green', icon: Icons.ControlsIcon },
    { id: 'buttons', title: 'Buttons and sheets', summary: 'Buttons, sheets, alerts and action sheets', group: 'kit', color: 'orange', icon: Icons.SheetIcon },
    { id: 'navigation', title: 'Navigation', summary: 'Pages, the navigation bar and going back', group: 'kit', color: 'purple', icon: Icons.NavigationIcon },
    { id: 'chat', title: 'Chat', summary: 'Chat bubbles, a header and a composer', group: 'kit', color: 'pink', icon: Icons.ChatIcon },
    { id: 'people', title: 'People and media', summary: 'Avatars, profile rows, cards and galleries', group: 'kit', color: 'lightblue', icon: Icons.PeopleIcon },

    { id: 'popups', title: 'Pop-ups and menus', summary: 'The phone’s pop-ups and context menus', group: 'components', color: 'grey', icon: Icons.PopUpIcon },
    { id: 'pickers', title: 'Pickers', summary: 'Gallery, contacts, colours, emoji, GIFs and songs', group: 'components', color: 'red', icon: Icons.PickersIcon },
    { id: 'camera', title: 'Camera', summary: 'Photos and videos from the phone camera', group: 'components', color: 'darkblue', icon: Icons.CameraIcon },
    { id: 'calls', title: 'Contact card and calls', summary: 'Open a contact card, dial and call', group: 'components', color: 'green', icon: Icons.CallIcon },

    { id: 'notifications', title: 'Notifications', summary: 'From the page, from Lua and in GTA', group: 'features', color: 'red', icon: Icons.BellIcon },
    { id: 'live-tray', title: 'Live tray', summary: 'Live activity over the status bar', group: 'features', color: 'green', icon: Icons.TrayIcon },
    { id: 'widgets', title: 'Widgets', summary: 'Home screen widgets your app ships', group: 'features', color: 'orange', icon: Icons.WidgetsIcon },
    { id: 'sharing', title: 'Sharing and AirShare', summary: 'Share to apps and to phones nearby', group: 'features', color: 'blue', icon: Icons.ShareIcon },
    { id: 'open-apps', title: 'Open other apps', summary: 'Messages, Mail, Birdy and more, filled in', group: 'features', color: 'purple', icon: Icons.OpenAppIcon },
    { id: 'launch', title: 'Launch data', summary: 'What your app gets when it opens', group: 'features', color: 'darkblue', icon: Icons.LaunchIcon },
    { id: 'settings', title: 'Settings and theme', summary: 'Theme, locale, status bar and home bar', group: 'features', color: 'grey', icon: Icons.SettingsIcon },

    { id: 'round-trip', title: 'Calling Lua', summary: 'fetchNui to a Lua callback and back', group: 'lua', color: 'orange', icon: Icons.RoundTripIcon },
    { id: 'lua-messages', title: 'Messages from Lua', summary: 'Lua pushes data to the page', group: 'lua', color: 'blue', icon: Icons.InboxIcon }
];

export const findTopic = (id: unknown) => (typeof id === 'string' ? topics.find((topic) => topic.id === id) : undefined);
