import { Header } from '@/components/header';
import { InfoItem } from '@/components/shared/info-item';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useInitials } from '@/hooks/use-initials';
import AppLayout from '@/layouts/app-layout';
import { Mahasiswa } from '@/types/mahasiswa/mahasiswa';
import { Head, Link, usePage } from '@inertiajs/react';

const Edit = () => {
    const getInitials = useInitials();
    const { mahasiswa } = usePage<{ mahasiswa: Mahasiswa }>().props;

    const tabs = [
        {
            name: 'Pribadi',
            route: 'master-data.mahasiswa.pribadi',
            href: route('master-data.mahasiswa.pribadi', mahasiswa?.id),
        },
        {
            name: 'Orang Tua',
            route: 'master-data.mahasiswa.orang-tua',
            href: route('master-data.mahasiswa.orang-tua', mahasiswa?.id),
        },
        {
            name: 'Alamat Menetap',
            route: 'master-data.mahasiswa.alamat',
            href: route('master-data.mahasiswa.alamat', mahasiswa?.id),
        },
        {
            name: 'Asal Sekolah',
            route: 'master-data.mahasiswa.asal-sekolah',
            href: route('master-data.mahasiswa.asal-sekolah', mahasiswa?.id),
        },
        {
            name: 'Asal Perguruan Tinggi',
            route: 'master-data.mahasiswa.asal-perguruan-tinggi',
            href: route('master-data.mahasiswa.asal-perguruan-tinggi', mahasiswa?.id),
        },
        {
            name: 'Arsip',
            route: 'master-data.mahasiswa.arsip',
            href: route('master-data.mahasiswa.arsip', mahasiswa?.id),
        },
        {
            name: 'Kegiatan',
            route: 'master-data.mahasiswa.kegiatan',
            href: route('master-data.mahasiswa.kegiatan', mahasiswa?.id),
        },
        {
            name: 'Bank',
            route: 'master-data.mahasiswa.bank',
            href: route('master-data.mahasiswa.bank', mahasiswa?.id),
        },
    ];

    const currentRoute = route().current() || '';

    const getTabClass = (tab: { name: string; route: string; href: string }) =>
        `relative flex min-h-[55px] flex-col items-center justify-center px-2 py-3 text-xs font-medium transition-all duration-200 last:border-r-0 hover:bg-gray-50 ${
            tab.route === currentRoute
                ? 'bg-blue-50 font-semibold text-blue-700 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-1 after:bg-blue-500'
                : 'text-gray-700 hover:text-blue-700'
        }`;

    const CustomTabs = () => (
        <div className="m-4 bg-white">
            <div className="w-full">
                {/* Desktop View */}
                <div className="hidden lg:block">
                    <nav className="grid grid-cols-7 gap-0">
                        {tabs.map((tab) => (
                            <Link key={tab.name} href={tab.href} className={getTabClass(tab)} title={tab.name} preserveScroll preserveState>
                                <span className="line-clamp-2 px-1 text-center leading-tight break-words capitalize">{tab.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Tablet View */}
                <div className="hidden md:block lg:hidden">
                    <div className="scrollbar-hide overflow-x-auto">
                        <nav className="flex min-w-max">
                            {tabs.map((tab) => (
                                <Link
                                    key={tab.name}
                                    href={tab.href}
                                    className={getTabClass(tab)
                                        .replace('min-h-[55px]', 'min-h-[60px] min-w-[140px]')
                                        .replace('text-xs', 'text-sm')
                                        .replace('px-2', 'px-4')}
                                    title={tab.name}
                                    preserveScroll
                                    preserveState
                                >
                                    <span className="line-clamp-2 px-1 text-center leading-tight break-words capitalize">{tab.name}</span>
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Mobile View */}
                <div className="md:hidden">
                    <div className="px-4 py-3">
                        <select
                            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                            value={currentRoute}
                            onChange={(e) => {
                                const selectedTab = tabs.find((tab) => tab.route === e.target.value);
                                if (selectedTab) {
                                    window.location.href = selectedTab.href;
                                }
                            }}
                        >
                            {tabs.map((tab) => (
                                <option key={tab.name} value={tab.route}>
                                    {tab.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <Head title="Data Mahasiswa" />
            <Header title="Data Mahasiswa" />

            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Data Mahasiswa</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                        <div className="">
                            <Avatar className="h-50 w-50 overflow-hidden rounded-full">
                                <AvatarImage src={''} alt={'-'} />
                                <AvatarFallback className="rounded-lg bg-neutral-200 text-3xl text-black dark:bg-neutral-700 dark:text-white">
                                    {getInitials('-')}
                                </AvatarFallback>
                            </Avatar>
                        </div>
                        <div className="col-span-2 grid grid-cols-1 gap-4">
                            <InfoItem label="Mahasiswa" value={mahasiswa?.nama ?? '-'} subvalue="A" />
                            <InfoItem
                                label="Program Studi"
                                value={mahasiswa?.prodi?.nama_prodi ?? '-'}
                                subvalue={mahasiswa?.prodi?.kode_prodi ?? '-'}
                            />
                            <InfoItem label="Pegawai P.A" value="-" />
                            <InfoItem label="Sesi / Jumlah SKS" value="-" />
                        </div>
                        <div className="col-span-2 grid grid-cols-1 gap-4">
                            <InfoItem label="NIM/Kode APL" value={mahasiswa?.nim ?? '-'} />
                            <InfoItem label="Program/Kelompok" value={mahasiswa?.program?.nama ?? '-'} subvalue={mahasiswa?.program?.kode ?? '-'} />
                            <InfoItem label="Masa Studi" value={'-'} />
                            <InfoItem
                                label="Status Awal/Smst/Mhsw"
                                value={mahasiswa?.status_awal?.nama ?? '-'}
                                subvalue={mahasiswa?.status_awal?.kode ?? '-'}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <CustomTabs />
        </>
    );
};

export default Edit;

Edit.layout = (page: React.ReactNode) => <AppLayout children={page} />;
