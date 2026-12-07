export {};

declare global {
    type LBBuiltinShareType = 'image' | 'video' | 'contact' | 'location' | 'note' | 'voicememo';

    type LBSharePreview = {
        title: string;
        subtitle?: string;
        image?: string;
    };

    type LBShareButton = {
        title: string;
        icon?: string;
        cb: () => void;
    };

    type LBShareRequest = {
        type: LBBuiltinShareType | (string & {});
        data: unknown;
        preview?: LBSharePreview;
        text?: string;
        attachments?: string[];
        buttons?: LBShareButton[];
        airShare?: boolean;
    };

    type LBSharedPayload = {
        type: string;
        data: unknown;
        text?: string;
        attachments?: string[];
    };

    type LBShareLaunch = {
        share: LBSharedPayload;
        via: 'share' | 'airshare';
        sender?: { name: string };
    };

    type LBLaunchData = Record<string, unknown> & Partial<LBShareLaunch>;

    function Share(request: LBShareRequest): boolean;
    function OnLaunch(cb: (data: LBLaunchData) => void): () => void;
    function GetLaunchData(): LBLaunchData | null;
    function setApp(app: string | { name: string; data?: Record<string, unknown> }): void;
}
