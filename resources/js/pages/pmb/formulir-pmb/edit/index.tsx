import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { Link, router, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Fragment } from 'react/jsx-runtime';

const EditFormulirPmb = () => {
    const { id } = usePage<{ id: string }>().props;

    const tabs = [
        {
            name: 'Data Pendaftar',
            route: 'pmb.formulir-pmb.data-pendaftar',
            href: route('pmb.formulir-pmb.data-pendaftar', id),
        },
        {
            name: 'Peminatan Prodi',
            route: 'pmb.formulir-pmb.peminatan-prodi',
            href: route('pmb.formulir-pmb.peminatan-prodi', id),
        },
        {
            name: 'Data Pendidikan',
            route: 'pmb.formulir-pmb.data-pendidikan',
            href: route('pmb.formulir-pmb.data-pendidikan', id),
        },
        {
            name: 'Data Kependudukan',
            route: 'pmb.formulir-pmb.data-kependudukan',
            href: route('pmb.formulir-pmb.data-kependudukan', id),
        },
        {
            name: 'Data Menetap',
            route: 'pmb.formulir-pmb.data-menetap',
            href: route('pmb.formulir-pmb.data-menetap', id),
        },
        // {
        //     name: 'Data Lain',
        //     route: 'pmb.formulir-pmb.data-lain',
        //     href: route('pmb.formulir-pmb.data-lain', id),
        // },
        {
            name: 'Data Kontak',
            route: 'pmb.formulir-pmb.data-kontak',
            href: route('pmb.formulir-pmb.data-kontak', id),
        },
        {
            name: 'Data Orang Tua',
            route: 'pmb.formulir-pmb.data-orang-tua',
            href: route('pmb.formulir-pmb.data-orang-tua', id),
        },
        {
            name: 'Data Pekerjaan',
            route: 'pmb.formulir-pmb.data-pekerjaan',
            href: route('pmb.formulir-pmb.data-pekerjaan', id),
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
        <Fragment>
            <div className="mx-4">
                <Header title="Edit Formulir PMB">
                    <Button variant="outline" onClick={() => router.get('/dashboard/pmb/formulir-pmb')}>
                        <ArrowLeft />
                        Kembali
                    </Button>
                </Header>
            </div>
            <CustomTabs />
        </Fragment>
    );
};

export default EditFormulirPmb;

EditFormulirPmb.layout = (page: React.ReactNode) => <AppLayout children={page} />;
