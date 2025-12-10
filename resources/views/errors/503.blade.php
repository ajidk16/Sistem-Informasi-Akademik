<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"/>
    <title>SIAKAD • Sedang Maintenance</title>
    <meta name="color-scheme" content="light dark">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    animation: {
                        'spin-slow': 'spin 6s linear infinite',
                        'float': 'float 6s ease-in-out infinite',
                        'pulse-slow': 'pulse 3s cubic-bezier(.4,0,.6,1) infinite',
                    },
                    keyframes: {
                        float: { '0%,100%': { transform:'translateY(0)' }, '50%': { transform:'translateY(-8px)' } }
                    },
                    boxShadow:{
                        'soft':'0 10px 30px rgba(2,6,23,.12)'
                    }
                }
            }
        }
    </script>
    <style>
        .gradient-bg{
            background: radial-gradient(1200px 500px at 10% -10%, rgba(59,130,246,.25), transparent),
            radial-gradient(900px 400px at 110% 10%, rgba(99,102,241,.25), transparent),
            linear-gradient(180deg,#f8fafc,#eef2ff);
        }
        @media (prefers-color-scheme: dark){
            .gradient-bg{
                background: radial-gradient(1200px 500px at 10% -10%, rgba(59,130,246,.25), transparent),
                radial-gradient(900px 400px at 110% 10%, rgba(99,102,241,.25), transparent),
                linear-gradient(180deg,#0b1220,#0f172a);
            }
        }
    </style>
</head>
<body class="min-h-screen gradient-bg text-slate-800 dark:text-slate-200 selection:bg-blue-200/60 dark:selection:bg-blue-400/30">

<!-- Top ribbon -->
<div class="w-full bg-blue-600/90 dark:bg-blue-500/90 text-white text-center text-xs tracking-wide py-2">
    SIAKAD sedang ditingkatkan — mohon tunggu sebentar ⚙️
</div>

<main class="px-4 py-10 sm:py-16">
    <div class="max-w-xl mx-auto relative">

        <!-- floating dots -->
        <div class="absolute -top-6 -left-6 w-20 h-20 rounded-full bg-blue-500/10 blur-2xl animate-float"></div>
        <div class="absolute -bottom-10 -right-8 w-24 h-24 rounded-full bg-indigo-500/10 blur-2xl animate-float" style="animation-delay:1.2s"></div>

        <!-- Card -->
        <section class="backdrop-blur-md bg-white/70 dark:bg-slate-900/60 rounded-2xl shadow-soft border border-slate-200/60 dark:border-slate-700/60 overflow-hidden">
            <!-- header -->
            <div class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex items-center gap-3">
                <svg class="w-6 h-6 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.57-.94 1.12-.94h2.572c.55 0 1.03.398 1.12.94l.213 1.277a8.12 8.12 0 0 1 1.756 1.016l1.21-.484c.51-.205 1.095.02 1.337.51l1.286 2.57c.242.49.067 1.083-.4 1.374l-1.094.676a8.203 8.203 0 0 1 0 2.03l1.094.675c.467.29.642.884.4 1.375l-1.286 2.57a1.1 1.1 0 0 1-1.337.51l-1.21-.485a8.12 8.12 0 0 1-1.756 1.017l-.213 1.276c-.09.543-.57.941-1.12.941h-2.572c-.55 0-1.03-.398-1.12-.94l-.213-1.277a8.12 8.12 0 0 1-1.756-1.016l-1.21.484a1.1 1.1 0 0 1-1.337-.51l-1.286-2.57a1.1 1.1 0 0 1 .4-1.374l1.094-.676a8.203 8.203 0 0 1 0-2.03l-1.094-.675a1.1 1.1 0 0 1-.4-1.375l1.286-2.57c.242-.49.827-.715 1.337-.51l1.21.485c.53-.39 1.12-.74 1.756-1.017l.213-1.276Z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                </svg>
                <h1 class="font-semibold tracking-wide">SIAKAD • Maintenance Mode</h1>
            </div>

            <!-- body -->
            <div class="p-6 sm:p-8">
                <h2 class="text-2xl sm:text-3xl font-bold leading-tight">Kami lagi beres-beres sistem ✨</h2>
                <p class="mt-3 text-slate-600 dark:text-slate-300">
                    Untuk meningkatkan performa dan stabilitas, sebagian layanan sedang kami perbarui.
                    Terima kasih sudah sabar menunggu.
                </p>

                <!-- progress -->
                <div class="mt-6">
                    <div class="flex justify-between text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2">
                        <span>Status pembaruan</span>
                        <span id="progress-label">Proses…</span>
                    </div>
                    <div class="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div id="progress-bar" class="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-700" style="width: 18%"></div>
                    </div>
                </div>

                <!-- countdown & actions -->
                <div class="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">


            <span class="text-sm text-slate-500 dark:text-slate-400">
              Otomatis memuat ulang dalam <b id="count">30</b> detik…
            </span>
                </div>

                <!-- contact -->
                <div class="mt-8 rounded-xl border border-slate-200/70 dark:border-slate-700/60 p-4 sm:p-5 bg-white/60 dark:bg-slate-800/40">
                    <div class="flex items-start gap-3">
                        <div class="shrink-0 mt-0.5">
                            <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15A2.25 2.25 0 0 1 2.25 17.25V6.75"/>
                                <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 9h9m-9 4.5h6"/>
                            </svg>
                        </div>
                        <div>
                            <p class="font-semibold">Butuh bantuan?</p>
                            <p class="text-sm text-slate-600 dark:text-slate-300">
                                Hubungi admin: <a href="mailto:admin@kampus.ac.id" class="underline font-medium">admin@kampus.ac.id</a>
                                • <a href="https://wa.me/6281234567890" class="underline font-medium" target="_blank" rel="noopener">WhatsApp</a>
                            </p>
                        </div>
                    </div>
                </div>

                <p class="mt-6 text-xs text-slate-500 dark:text-slate-400">
                    Keterangan teknis: aplikasi dalam mode <code class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">503 Service Unavailable</code>.
                </p>
            </div>

            <!-- footer -->
            <div class="px-6 sm:px-8 py-4 bg-slate-50/70 dark:bg-slate-900/60 border-t border-slate-200/60 dark:border-slate-700/60 text-center text-xs text-slate-500">
                © {{ date('Y') }} SIAKAD Kampus • Semua Hak Dilindungi
            </div>
        </section>
    </div>
</main>

<script>
    // total waktu maintenance (8 jam = 28800 detik)
    const totalSeconds = 8 * 60 * 60;
    let elapsed = 0;

    // progress bar
    const progressBar = document.getElementById('progress-bar');
    const progressLabel = document.getElementById('progress-label');
    const countdownEl = document.getElementById('count');

    function updateUI() {
        // hitung persentase
        const percent = Math.min(100, (elapsed / totalSeconds) * 100);
        progressBar.style.width = percent + '%';
        progressLabel.textContent = percent < 100 ? `Progres ${percent.toFixed(1)}%` : 'Selesai';

        // hitung sisa waktu
        const remaining = totalSeconds - elapsed;
        const hrs = Math.floor(remaining / 3600);
        const mins = Math.floor((remaining % 3600) / 60);
        const secs = remaining % 60;

        countdownEl.textContent = `${hrs}j ${mins}m ${secs}d`;
    }

    // update tiap detik
    const interval = setInterval(() => {
        elapsed++;
        updateUI();

        if (elapsed >= totalSeconds) {
            clearInterval(interval);
            location.reload();
        }
    }, 1000);

    // tombol reload manual
    document.getElementById('reloadBtn').addEventListener('click', () => location.reload());

    // initial render
    updateUI();
</script>
</body>
</html>
