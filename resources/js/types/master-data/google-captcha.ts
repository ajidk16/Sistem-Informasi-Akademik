export interface GoogleCaptcha {
    id: number;
    url: string;
    site_key: string;
    secret_key: string;
}

export interface GoogleCaptchaLink {
    url: string | null;
    label: string;
    active: boolean;
}
