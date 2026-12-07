import type { ComponentType } from 'react';
import { Home } from './Home';
import { NotificationsPage, LiveTrayPage, WidgetsPage } from './pages/Features';
import { ButtonsPage, ChatPage, ControlsPage, NavigationPage, NestedPage, PeoplePage, RowsPage } from './pages/Kit';
import { LuaMessagesPage, RoundTripPage } from './pages/Lua';
import { CallsPage, CameraPage, PickersPage, PopUpsPage } from './pages/PhoneComponents';
import { LaunchPage, OpenAppsPage, SettingsPage, SharingPage } from './pages/Sharing';

export const routes: Record<string, ComponentType<any>> = {
    home: Home,
    nested: NestedPage,

    rows: RowsPage,
    controls: ControlsPage,
    buttons: ButtonsPage,
    navigation: NavigationPage,
    chat: ChatPage,
    people: PeoplePage,

    popups: PopUpsPage,
    pickers: PickersPage,
    camera: CameraPage,
    calls: CallsPage,

    notifications: NotificationsPage,
    'live-tray': LiveTrayPage,
    widgets: WidgetsPage,
    sharing: SharingPage,
    'open-apps': OpenAppsPage,
    launch: LaunchPage,
    settings: SettingsPage,

    'round-trip': RoundTripPage,
    'lua-messages': LuaMessagesPage
};
