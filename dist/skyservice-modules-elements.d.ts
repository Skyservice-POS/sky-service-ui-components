export { default as globalStore } from './globalStores/globalStore';
declare const notificationModule: {
    notify: {
        default: (config: import('./web-components/notification/types/notifyTypes').NotifyConfig) => Promise<string | number | null>;
        success: (config: import('./web-components/notification/types/notifyTypes').NotifyConfig) => Promise<string | number | null>;
        error: (config: import('./web-components/notification/types/notifyTypes').NotifyConfig) => Promise<string | number | null>;
        warning: (config: import('./web-components/notification/types/notifyTypes').NotifyConfig) => Promise<string | number | null>;
        info: (config: import('./web-components/notification/types/notifyTypes').NotifyConfig) => Promise<string | number | null>;
        loading: (config: import('./web-components/notification/types/notifyTypes').NotifyConfig) => Promise<string | number | null>;
        dismiss: (toastId: string | number, elementId?: string) => Promise<void>;
    };
};
export { notificationModule };
