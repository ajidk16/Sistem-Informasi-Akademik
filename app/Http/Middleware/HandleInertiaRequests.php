<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'recaptcha_site_key' => config('services.recaptcha.site_key'),
            'flash' => [
                'message' => fn () => $request->session()->get('message'),
            ],
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $request->user(),
                'permissions' => fn () => $request->user() ? $request->user()->getUserPermissions()
                : [],
                // $request->user() ?
                // $request->user()->getUserPermissions() : [],
                // 'super' => $request->user() ? $request->user()->isSuperAdmin() : false,
                'userRole' => $request->user() ? $request->user()->userRoles : [],
                'roles' => $request->user() ? $request->user()->roles : [],
            ],
            'ziggy' => fn (): array => cache()->remember(
                'ziggy_routes',
                3600, // Cache for 1 hour
                fn () => [
                    ...(new Ziggy)->toArray(),
                    'location' => $request->url(),
                ]
            ),
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'locale' => app()->getLocale(),
            'setup_status_awal' => getStatusAwal(),
            'setup_kampus' => getKampus(),
            'setup_prodi' => getProdi(),
            'setup_program' => getProgram(),
            'setup_tahun_akademik' => getTahunAkademik(),
            'setup_formulir' => getFormulir(),
            'setup_jenis_aktivitas' => getJenisAktivitas(),
            'setup_fakultas' => getFakultas(),
            'setup_pmb_grade' => getPmbGrade(),
            'setup_kelompok' => getKelompok(),
            'setup_saat' => getSaat(),
            'setup_status_mahasiswa' => getStatusMahasiswa(),
            'setup_kegiatan_akademik' => getKegiatanAkademik(),
        ];
    }
}
