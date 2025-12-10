<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <title>404 • Halaman Tidak Ditemukan | SIAKAD</title>
    <meta name="color-scheme" content="light dark">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: { extend: {
                    animation:{ 'float':'float 6s ease-in-out infinite','pulse-slow':'pulse 3s ease-in-out infinite' },
                    keyframes:{ float:{'0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-8px)'}}},
                    boxShadow:{ soft:'0 10px 30px rgba(2,6,23,.12)'}
                }}
        }
    </script>
    <style>
        .bg-grad{background:
            radial-gradient(1000px 400px at 10% -10%, rgba(59,130,246,.25), transparent),
            radial-gradient(900px 380px at 110% 10%, rgba(99,102,241,.25), transparent),
            linear-gradient(180deg,#f8fafc,#eef2ff);}
        @media (prefers-color-scheme:dark){
            .bg-grad{background:
                radial-gradient(1000px 400px at 10% -10%, rgba(59,130,246,.25), transparent),
                radial-gradient(900px 380px at 110% 10%, rgba(99,102,241,.25), transparent),
                linear-gradient(180deg,#0b1220,#0f172a);}
        }
    </style>
</head>
<body class="min-h-screen bg-grad text-slate-800 dark:text-slate-200">
<main class="px-4 py-12 sm:py-20">
    <div class="max-w-2xl mx-auto relative">
        <div class="absolute -top-10 -left-8 w-24 h-24 rounded-full bg-blue-500/10 blur-2xl animate-float"></div>
        <div class="absolute -bottom-12 -right-8 w-28 h-28 rounded-full bg-indigo-500/10 blur-2xl animate-float" style="animation-delay:1.2s"></div>

        <section class="backdrop-blur-md bg-white/70 dark:bg-slate-900/60 rounded-2xl shadow-soft border border-slate-200/60 dark:border-slate-700/60 overflow-hidden">
            <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center gap-3">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2"/>
                </svg>
                <h1 class="font-semibold tracking-wide">SIAKAD • 404 Not Found</h1>
            </div>

            <div class="p-6 sm:p-10">
                <div class="flex items-center gap-4">
                    <span class="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">404</span>
                    <h2 class="text-2xl sm:text-3xl font-bold">Halaman tidak ditemukan</h2>
                </div>
                <p class="mt-3 text-slate-600 dark:text-slate-300">
                    Maaf, tautan yang Anda akses tidak tersedia atau sudah dipindahkan.
                </p>

                <!-- Search suggestion -->
{{--                <form action="{{ url('/search') }}" method="GET" class="mt-6 flex items-stretch gap-2">--}}
{{--                    <input name="q" placeholder="Cari menu atau halaman di SIAKAD..."--}}
{{--                           class="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/50 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">--}}
{{--                    <button class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold">Cari</button>--}}
{{--                </form>--}}

                <div class="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href="{{ url('/') }}" class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
                        Kembali ke Beranda
                        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>
                    </a>
                    <a href="{{ url()->previous() }}" class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold">
                        Halaman Sebelumnya
                    </a>
                    @php
                        $waNumber = '6289649532860';
                        $waText   = urlencode('Halo Admin SIAKAD, saya melihat halaman maintenance (503). Mohon infonya ya.');
                    @endphp
                    <a  href="https://wa.me/{{ $waNumber }}?text={{ $waText }}"  target="_blank" rel="noopener" class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold">
                        Laporkan Masalah
                    </a>
                </div>

                <p class="mt-8 text-xs text-slate-500 dark:text-slate-400">
                    Kode: 404 • Waktu: {{ now()->format('d M Y H:i') }} WIB
                </p>
            </div>

            <div class="px-6 sm:px-8 py-4 bg-slate-50/70 dark:bg-slate-900/60 border-t border-slate-200/60 dark:border-slate-700/60 text-center text-xs text-slate-500">
                © {{ date('Y') }} SIAKAD Kampus • Semua Hak Dilindungi
            </div>
        </section>
    </div>
</main>
</body>
</html>
