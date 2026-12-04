declare module '@lbphone/components' {
    import type { ChangeEvent, ComponentType, Context, CSSProperties, DetailedHTMLProps, FC, ForwardedRef, HTMLAttributes, JSX, MouseEvent, ReactElement, ReactNode, Ref, RefObject, UIEvent, UIEventHandler } from 'react';

    type SlotProps = { children?: ReactNode; className?: string };

    export type TextVariant = 'largeTitle' | 'navTitle' | 'rowTitle' | 'value' | 'description' | 'groupHeader';
    export type TextTone = 'primary' | 'secondary' | 'blue' | 'red' | 'grey';

    export const Text: FC<{
        children?: ReactNode;
        variant?: TextVariant;
        tone?: TextTone;
        weight?: number | string;
        as?: keyof JSX.IntrinsicElements;
        className?: string;
        style?: CSSProperties;
        onClick?: () => void;
    }>;

    export type IconTileColor = 'orange' | 'blue' | 'darkblue' | 'lightblue' | 'green' | 'red' | 'pink' | 'purple' | 'grey';

    export const IconTile: FC<{ icon: ReactNode; color?: IconTileColor; className?: string }>;
    export const Avatar: FC<{ src?: string | null; name?: string; size?: string; className?: string; onClick?: (event: MouseEvent<HTMLDivElement>) => void }>;
    export const Badge: FC<SlotProps>;
    export const InsetGroup: FC<{ children?: ReactNode; last?: boolean; className?: string }>;
    export const GroupHeader: FC<SlotProps>;
    export const Toggle: FC<{ disabled?: boolean; theme?: 'light' | 'dark'; checked?: boolean; defaultChecked?: boolean; onChange?: () => void }>;

    type RowProps = {
        children?: ReactNode;
        onClick?: (event: MouseEvent<HTMLDivElement>) => void;
        clickable?: boolean;
        disabled?: boolean;
        selected?: boolean;
        bindings?: HTMLAttributes<HTMLDivElement>;
        className?: string;
    };

    type RowTitleProps = SlotProps & { tone?: TextTone; bold?: boolean };

    interface RowComponent extends FC<RowProps> {
        Leading: FC<SlotProps>;
        Content: FC<SlotProps>;
        Title: FC<RowTitleProps>;
        Subtitle: FC<SlotProps>;
        Description: FC<SlotProps>;
        Trailing: FC<SlotProps>;
        Value: FC<SlotProps>;
        Chevron: FC<{ className?: string }>;
        Badge: FC<SlotProps>;
    }

    export const Row: RowComponent;
    export const RowLeading: FC<SlotProps>;
    export const RowContent: FC<SlotProps>;
    export const RowTitle: FC<RowTitleProps>;
    export const RowSubtitle: FC<SlotProps>;
    export const RowDescription: FC<SlotProps>;
    export const RowTrailing: FC<SlotProps>;
    export const RowValue: FC<SlotProps>;
    export const RowChevron: FC<{ className?: string }>;
    export const RowBadge: FC<SlotProps>;

    export const ProfileRow: FC<{ avatar?: string | null; name?: string; info?: ReactNode; onClick?: () => void; className?: string }>;

    export type SwipeTone = 'red' | 'green' | 'blue' | 'orange' | 'yellow' | 'purple' | 'grey';

    export type SwipeAction = {
        label: ReactNode;
        onPress: () => void;
        icon?: ReactNode;
        tone?: SwipeTone;
        destructive?: boolean;
    };

    export type SwipeRevealLayout = {
        count: number;
        primary: number;
        width: number;
        spacing: number;
        expandAt: number;
    };

    export interface MotionValue<V = number> {
        get(): V;
        set(value: V, render?: boolean): void;
        getVelocity(): number;
        onChange(subscriber: (latest: V) => void): () => void;
    }

    export const SwipeRow: FC<{
        children: ReactNode;
        actions: SwipeAction[];
        leadingActions?: SwipeAction[];
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        disabled?: boolean;
        className?: string;
    }>;
    export const DeleteBadge: FC<{ visible?: boolean; onClick?: () => void }>;
    export const RevealAction: FC<{
        x: MotionValue<number>;
        side: 'leading' | 'trailing';
        layout: () => SwipeRevealLayout;
        index: number;
        label: ReactNode;
        icon?: ReactNode;
        tone?: SwipeTone;
        className: string;
        onPress: () => void;
    }>;

    export const Card: FC<{ children?: ReactNode; onClick?: () => void; selected?: boolean; className?: string }>;

    export type ButtonVariant = 'plain' | 'gray' | 'filled' | 'destructive';

    export const Button: FC<{ children?: ReactNode; variant?: ButtonVariant; onClick?: () => void; disabled?: boolean; loading?: boolean; fullWidth?: boolean; className?: string }>;
    export const ActivityIndicator: FC<{ className?: string; size?: string }>;
    export const NavBar: FC<{ title?: ReactNode; backLabel?: ReactNode; onBack?: () => void; trailing?: ReactNode; largeTitle?: boolean; nested?: boolean; className?: string }>;
    export const SearchField: FC<{ placeholder?: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void; theme?: 'dark' | 'light' }>;
    export const Field: FC<{
        value?: string;
        defaultValue?: string;
        placeholder?: string;
        maxLength?: number;
        onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
        onBlur?: () => void;
        className?: string;
    }>;
    export const Selectable: FC<{
        leading?: ReactNode;
        title?: ReactNode;
        titleWrap?: boolean;
        description?: ReactNode;
        selected?: boolean;
        onSelect?: () => void;
        disabled?: boolean;
        checkmarkSide?: 'leading' | 'trailing';
        className?: string;
    }>;
    export const Slider: FC<{ min: number; max: number; step: number; value: number; id?: string; onChange: (value: number) => void }>;

    export type AuthFormField = {
        key: string;
        type?: string;
        placeholder?: string;
        value?: string;
        defaultValue?: string;
        maxLength?: number;
        disabled?: boolean;
        suffix?: ReactNode;
        error?: ReactNode;
        onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
    };

    export const AuthForm: FC<{
        icon?: ReactNode;
        title?: ReactNode;
        subtitle?: ReactNode;
        fields: AuthFormField[];
        submitLabel: ReactNode;
        onSubmit: () => void | Promise<unknown>;
        submitDisabled?: boolean;
        footer?: ReactNode;
        className?: string;
    }>;

    export const Modal: FC<{ open: boolean; onClose: () => void; title?: ReactNode; children?: ReactNode; dismissable?: boolean; className?: string }>;

    export type AlertButton = {
        label: string;
        variant?: ButtonVariant;
        onPress?: () => void;
    };

    export const Alert: FC<{ open: boolean; onClose: () => void; title?: ReactNode; message?: ReactNode; buttons?: AlertButton[]; className?: string }>;
    export const Sheet: FC<{ open: boolean; onClose: () => void; children?: ReactNode; dismissable?: boolean; showHandle?: boolean; className?: string; containerClassName?: string }>;
    export const PageSheet: FC<{
        open: boolean;
        onClose: () => void;
        title?: ReactNode;
        leading?: ReactNode;
        trailing?: ReactNode;
        children?: ReactNode;
        footer?: ReactNode;
        className?: string;
    }>;

    export type ActionSheetAction = {
        label: string;
        destructive?: boolean;
        disabled?: boolean;
        onPress?: () => void;
    };

    export const ActionSheet: FC<{ open: boolean; onClose: () => void; title?: ReactNode; actions: ActionSheetAction[]; cancelLabel?: string; className?: string }>;

    export type TabBarItem<T extends string = string> = {
        id: T;
        label?: ReactNode;
        icon?: ReactNode;
    };

    export type TabBarAlign = 'center' | 'end';

    export type TabBarAccessory = {
        icon: ReactNode;
        onClick: () => void;
    };

    export function TabBar<T extends string>(props: {
        tabs: TabBarItem<T>[];
        active: T;
        onChange: (id: T) => void;
        align?: TabBarAlign;
        accessory?: TabBarAccessory;
        className?: string;
    }): ReactElement | null;

    export function List<T>(props: {
        children?: ReactNode;
        items?: T[];
        renderItem?: (item: T, index: number) => ReactNode;
        getKey?: (item: T, index: number) => string | number;
        estimateSize?: number;
        overscan?: number;
        onScroll?: UIEventHandler<HTMLDivElement>;
        className?: string;
        header?: ReactNode;
        footer?: ReactNode;
        scrollRef?: RefObject<HTMLDivElement>;
    }): ReactElement | null;

    export type InsetSection<T> = {
        key: string | number;
        header?: ReactNode;
        items: T[];
    };

    export function InsetList<T>(props: {
        sections: InsetSection<T>[];
        getKey: (item: T, index: number) => string | number;
        renderItem: (item: T, index: number, section: InsetSection<T>) => ReactNode;
        estimateSize?: number;
        headerEstimateSize?: number;
        stickyHeaders?: boolean;
        overscan?: number;
        onScroll?: UIEventHandler<HTMLDivElement>;
        header?: ReactNode;
        footer?: ReactNode;
        className?: string;
    }): ReactElement | null;

    export type GridSection<T> = {
        key: string | number;
        header?: ReactNode;
        items: T[];
    };

    export function VirtualGrid<T>(props: {
        items?: T[];
        sections?: GridSection<T>[];
        lanes: number;
        estimateRowHeight: number;
        headerEstimateSize?: number;
        gap?: number;
        getKey: (item: T, index: number) => string | number;
        renderCell: (item: T, index: number) => ReactNode;
        overscan?: number;
        onScroll?: UIEventHandler<HTMLDivElement>;
        className?: string;
        startAtBottom?: boolean;
        onReachStart?: () => void;
        reachStartThreshold?: number;
    }): ReactElement | null;

    export type ChatListHandle = {
        scrollToBottom: (smooth?: boolean) => void;
        scrollToIndex: (index: number, opts?: { align?: 'start' | 'center' | 'end' | 'auto'; smooth?: boolean }) => void;
        getScrollElement: () => HTMLDivElement | null;
    };

    export function ChatList<T>(props: {
        items: T[];
        getKey: (item: T, index: number) => string | number;
        renderItem: (item: T, index: number) => ReactNode;
        estimateSize?: number;
        overscan?: number;
        onReachStart?: () => void;
        reachStartThreshold?: number;
        stickToBottomThreshold?: number;
        onScroll?: (e: UIEvent<HTMLDivElement>) => void;
        className?: string;
        ref?: ForwardedRef<ChatListHandle>;
    }): ReactElement | null;

    export type ChatReaction = {
        emoji: string;
        count: number;
        reacted?: boolean;
    };

    export type ChatBubbleReply = {
        author?: ReactNode;
        preview: ReactNode;
        onClick?: () => void;
        variant?: 'dm' | 'group';
        self?: boolean;
    };

    export const ChatBubble: FC<{
        sender: 'self' | 'other';
        senderName?: ReactNode;
        reply?: ChatBubbleReply;
        children?: ReactNode;
        reactions?: ChatReaction[];
        onReact?: (emoji: string) => void;
        reactionPickerOpen?: boolean;
        reactionEmojis?: string[];
        onReply?: () => void;
        onReactRequest?: () => void;
        bindings?: HTMLAttributes<HTMLDivElement>;
        status?: ReactNode;
        error?: ReactNode;
        className?: string;
    }>;

    export type ChatComposerReply = {
        content: ReactNode;
        label?: ReactNode;
        author?: ReactNode;
        timestamp?: ReactNode;
        self?: boolean;
        onClose: () => void;
    };

    export const ChatComposer: FC<{
        value: string;
        onChange: (value: string) => void;
        onSend: () => void;
        placeholder?: string;
        canSend?: boolean;
        sendPlacement?: 'inside' | 'beside' | 'none';
        leading?: ReactNode;
        trailing?: ReactNode;
        insideLeading?: ReactNode;
        insideTrailing?: ReactNode;
        actions?: ReactNode;
        attachments?: ReactNode;
        reply?: ChatComposerReply;
        inputSlot?: ReactNode;
        panel?: ReactNode;
        inputRef?: Ref<HTMLInputElement>;
        className?: string;
    }>;

    export type ChatComposerButtonProps = {
        icon?: ReactNode;
        label?: ReactNode;
        onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
        active?: boolean;
        disabled?: boolean;
        variant?: 'plain' | 'tinted' | 'send';
        className?: string;
    };

    export const ChatComposerButton: FC<ChatComposerButtonProps>;
    export const ChatHeader: FC<{
        onBack?: () => void;
        backBadge?: ReactNode;
        avatar?: ReactNode;
        title?: ReactNode;
        subtitle?: ReactNode;
        actions?: ReactNode;
        onTitleClick?: () => void;
        className?: string;
    }>;
    export const AvatarGroup: FC<{ srcs?: (string | null | undefined)[]; names?: (string | undefined)[]; size?: string; framed?: boolean; className?: string; onClick?: () => void }>;
    export const ImageGallery: FC<{ images: string[]; blur?: boolean; onImageClick?: (index: number) => void; className?: string }>;
    export const DialPad: FC<{
        value?: ReactNode;
        subtitle?: ReactNode;
        textSize?: number;
        onKeyDown: (key: string) => void;
        onKeyUp?: () => void;
        onDelete: () => void;
        onCall: () => void;
        onCallContextMenu?: (event: MouseEvent<HTMLDivElement>) => void;
        callDisabled?: boolean;
        hideCall?: boolean;
        className?: string;
    }>;
    export const ActionButton: FC<{
        icon: ReactNode;
        label?: ReactNode;
        tone?: 'blue' | 'green' | 'red';
        onClick?: () => void;
        onContextMenu?: (event: MouseEvent<HTMLDivElement>) => void;
        disabled?: boolean;
        className?: string;
    }>;

    export type TabSwitcherOption<T extends string> = {
        id: T;
        label: ReactNode;
    };

    export function TabSwitcher<T extends string>(props: { options: TabSwitcherOption<T>[]; value: T; onChange: (id: T) => void; className?: string }): ReactElement | null;

    export const ThemeScope: FC<{ theme: 'light' | 'dark'; children?: ReactNode; className?: string }>;

    export type RouteParams = Record<string, any>;
    export type Routes = Record<string, ComponentType<any>>;

    export type NavEntry = {
        route: string;
        params: RouteParams;
        key: string;
    };

    export type NavDirection = 'forward' | 'back' | 'none';
    export type NavTransition = 'push' | 'tab';

    export type NavState = {
        history: NavEntry[];
        direction: NavDirection;
        transition?: NavTransition;
    };

    export type NavStateListener = (value: NavState | null, partialUpdate?: Partial<NavState>) => void;

    export interface NavigationStore {
        value: NavState | null;
        listen(listener: NavStateListener): NavigationStore;
        unlisten(listener: NavStateListener): NavigationStore;
        set(value: NavState | null, mutation?: Partial<NavState>): NavigationStore;
        patch(mutation: Partial<NavState>, config?: { deep?: boolean }): NavigationStore;
        reset(): NavigationStore;
    }

    export type SplitOptions = {
        list: string[];
        empty?: string;
        collapse?: boolean;
    };

    export type PaneSource = 'list' | 'detail';

    export type CreateNavigationOptions = {
        initial?: string;
        tabs?: string[];
        split?: SplitOptions;
    };

    export type DeeplinkData = { view?: string } & Record<string, any>;

    export type DeeplinkOptions = {
        parent?: string;
        animate?: boolean;
    };

    export type Navigation = {
        store: NavigationStore;
        routes: Routes;
        tabs: string[];
        split: SplitOptions | null;
        setWide: (wide: boolean) => void;
        setSource: (source: PaneSource) => void;
        isSplit: () => boolean;
        push: (route: string, params?: RouteParams) => void;
        replace: (route: string, params?: RouteParams) => void;
        pop: () => void;
        reset: (route?: string, params?: RouteParams) => void;
        setTab: (route: string) => void;
        currentTab: () => string | null;
        canGoBack: () => boolean;
        current: () => NavEntry | null;
        applyDeeplink: (data: DeeplinkData, options?: DeeplinkOptions) => boolean;
    };

    export type Pane = {
        role: 'list' | 'detail';
        root: boolean;
        hasDetail: boolean;
    };

    export function createNavigation(routes: Routes, options?: string | CreateNavigationOptions): Navigation;
    export const Pages: FC<{ navigation: Navigation; className?: string }>;
    export function useNavigation(): Navigation;
    export function useOptionalNavigation(): Navigation | null;
    export const NavigationContext: Context<Navigation | null>;
    export const PaneContext: Context<Pane | null>;
    export const PaneReset: FC<{ children?: ReactNode }>;
    export function usePane(): Pane | null;
    export function isDetailRoot(pane: Pane | null): boolean;
    export function isListWithDetail(pane: Pane | null): boolean;

    export const React: typeof import('react');
    export const ReactDOM: typeof import('react-dom/client');
    export const version: string;

    export type LBKitMountNode = { component: string; props?: Record<string, unknown>; children?: LBKitMountChild };
    export type LBKitMountChild = string | number | LBKitMountNode | Array<string | number | LBKitMountNode | null | undefined> | null | undefined;
    export type LBKitMountHandle = { update: (next: LBKitMountNode) => void; unmount: () => void };

    export function mount(host: Element, node: LBKitMountNode): LBKitMountHandle;

    export function setStatusBarTone(tone: 'auto' | 'light' | 'dark'): void;

    export type LBKitRuntime = Omit<typeof import('@lbphone/components'), 'setStatusBarTone' | 'default'>;

    const LBKit: LBKitRuntime;
    export default LBKit;

    export type LBKitReactOnly = 'Pages' | 'NavigationContext' | 'PaneContext' | 'PaneReset' | 'RevealAction' | 'VirtualGrid' | 'List' | 'InsetList' | 'ChatList' | 'ChatComposer' | 'ChatComposerButton';

    type KebabCase<Name extends string, Done extends string = ''> = Name extends `${infer Head}${infer Rest}`
        ? KebabCase<Rest, `${Done}${Head extends Lowercase<Head> ? Head : Done extends '' ? Lowercase<Head> : `-${Lowercase<Head>}`}`>
        : Done;

    type KitExports = typeof import('@lbphone/components');
    type CapitalizedExport = { [Name in keyof KitExports]: Name extends string ? (Name extends Capitalize<Name> ? Name : never) : never }[keyof KitExports];

    export type LBKitTagName = `lb-${KebabCase<Exclude<CapitalizedExport, 'React' | 'ReactDOM' | LBKitReactOnly>>}`;

    export interface LBKitElement extends HTMLElement {
        props: Record<string, unknown> | undefined;
    }

    export type LBKitTagProps = DetailedHTMLProps<HTMLAttributes<LBKitElement>, LBKitElement> & { [prop: string]: unknown };

    global {
        interface Window {
            LBKit: LBKitRuntime;
        }

        interface HTMLElementTagNameMap extends Record<LBKitTagName, LBKitElement> {}

        namespace JSX {
            interface IntrinsicElements extends Record<LBKitTagName, LBKitTagProps> {}
        }
    }

    export {};
}
