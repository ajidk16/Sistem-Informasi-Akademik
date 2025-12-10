import '../css/app.css';
import './i18n';
// ...existing code...
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { configureEcho } from '@laravel/echo-react';
import './bootstrap';
configureEcho({
    broadcaster: 'reverb',
});

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
    setup({ el, App, props }) {

        const root = createRoot(el);

        root.render(
            <GoogleReCaptchaProvider
                reCaptchaKey={props.initialPage.props.recaptcha_site_key}
                scriptProps={{ async: true, defer: true, appendTo: "head" }}
            // useRecaptchaNet // aktifkan jika google.com diblok (Cina/Firewall)
            >
                <App {...props} />
            </GoogleReCaptchaProvider>
        );
    },
    progress: {
        color: '#3B82F6',// blue-500
    },
});

// This will set light / dark mode on load...
initializeTheme();
