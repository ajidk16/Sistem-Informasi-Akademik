<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        {{-- Inertia.js setup --}}
        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>
            <!-- Your code -->

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <link rel="icon" href="/sci-logo.png" sizes="any">
        <link rel="icon" href="/sci-logo.png" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/sci-logo.png">

        {{-- PWA Meta Tags --}}
        <meta name="theme-color" content="#0f172a">
        <meta name="mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
        <meta name="apple-mobile-web-app-title" content="SIAKAD">
        <meta name="msapplication-TileColor" content="#0f172a">
        <meta name="msapplication-config" content="/build/browserconfig.xml">

        {{-- iOS Splash Screen --}}
        <meta name="apple-touch-fullscreen" content="yes">
        <link rel="apple-touch-startup-image" href="/sci-logo.png">

        {{-- Additional PWA Meta Tags for Better Mobile Support --}}
        <meta name="format-detection" content="telephone=no">
        <meta name="msapplication-tap-highlight" content="no">
        <meta name="application-name" content="SIAKAD">

        {{-- PWA Manifest --}}
        <link rel="manifest" href="/build/manifest.webmanifest">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead

        {{-- PWA Service Worker Registration via Vite PWA --}}
        <script type="module" src="/build/registerSW.js"></script>
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
