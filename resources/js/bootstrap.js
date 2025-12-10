import Echo from 'laravel-echo';

import Pusher from 'pusher-js';
window.Pusher = Pusher;
const isSecure = window.location.protocol === 'https:';
window.Echo = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: "siakad.syntaxdev.my.id", // ← siakad.syntaxdev.my.id
    wsPort: isSecure ? 443 : (import.meta.env.VITE_REVERB_PORT ?? 8080),
    wssPort: 443,
    forceTLS: isSecure,
    enabledTransports: ['ws', 'wss'],
    // penting! path default Reverb
    disableStats: true,
});

console.log('Echo opts:', window.Echo.options);
