<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <title>500 • Terjadi Kesalahan Server | SIAKAD</title>
    <meta name="color-scheme" content="light dark">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = { theme: { extend:{
                    animation:{
                        'spin-slow':'spin 6s linear infinite',
                        'pulse-slow':'pulse 3s ease-in-out infinite'
                    }
                }}}
    </script>
    <style>
        .bg-grad {
            background: radial-gradient(1000px 400px at 10% -10%, rgba(59,130,246,.15), transparent),
            radial-gradient(900px 380px at 110% 10%, rgba(99,102,241,.15), transparent),
            linear-gradient(180deg,#f8fafc,#eef2ff);
        }
        @media (prefers-color-scheme:dark){
            .bg-grad {
                background: radial-gradient(1000px 400px at 10% -10%, rgba(59,130,246,.2), transparent),
                radial-gradient(900px 380px at 110% 10%, rgba(99,102,241,.2), transparent),
                linear-gradient(180deg,#0b1220,#111827);
            }
        }
    </style>
</head>
<body class="min-h-screen bg-grad text-slate-800 dark:text-slate-200 flex items-center justify-center px-4 py-10">

@php
    $waNumber = '6289649532860';
    $waText   = urlencode('Halo Admin SIAKAD, saya menemukan error 500 (Internal Server Error). Mohon dicek ya.');
@endphp

<main class="max-w-lg w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/70 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
    <!-- Header -->
    <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 flex items-center gap-3">
        <svg class="w-6 h-6 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3m0 3h.01M3 12a9 9 0 1 0 18 0A9 9 0 0 0 3 12Z"/>
        </svg>
        <h1 class="font-semibold tracking-wide">SIAKAD • 500 Internal Server Error</h1>
    </div>

    <!-- Body -->
    <div class="p-8 text-center">
        <div class="mb-6">
            <svg class="w-20 h-20 mx-auto text-blue-500 animate-pulse-slow" xmlns="http://www.w3.org/2000/svg" fill="none"
                 viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m0 3.75h.008v.008H12v-.008z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0z"/>
            </svg>
        </div>

        <h2 class="text-2xl font-semibold mb-2">Oops, ada yang salah 😥</h2>
        <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
            Server SIAKAD sedang mengalami kendala teknis. Tim kami sudah menerima notifikasi dan sedang memperbaikinya.
        </p>

        <!-- Action buttons -->
        <div class="flex flex-col sm:flex-row gap-3 justify-center">
            <button onclick="location.reload()"
                    class="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium shadow">
                Muat Ulang Halaman
            </button>
            <a href="{{ url('/') }}"
               class="px-4 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium shadow">
                Kembali ke Beranda
            </a>
            <a href="https://wa.me/{{ $waNumber }}?text={{ $waText }}" target="_blank" rel="noopener"
               class="px-4 py-1.5 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm font-medium shadow">
                Laporkan via WhatsApp
            </a>
        </div>

        <!-- Tips -->
        <div class="mt-8 text-left text-sm bg-white/60 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
            <p class="font-semibold mb-2">Tips untuk pengguna:</p>
            <ul class="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                <li>Coba muat ulang halaman beberapa saat lagi.</li>
                <li>Jika tetap error, kembali ke menu utama.</li>
                <li>Hubungi admin melalui WhatsApp jika mendesak.</li>
            </ul>
        </div>

        <p class="mt-6 text-xs text-slate-500 dark:text-slate-400">
            Kode: 500 • {{ now()->format('d M Y H:i') }} WIB
        </p>
    </div>

    <!-- Footer -->
    <div class="px-6 py-3 bg-slate-50/70 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500">
        © {{ date('Y') }} SIAKAD Kampus • Semua Hak Dilindungi
    </div>
</main>
</body>
</html>
