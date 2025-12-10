import { Link, router } from '@inertiajs/react';

interface KurikulumTabsProps {
    active: string;
    tabs?: { name: string; routes: string[] }[];
}

export default function Tabs({ tabs, active }: KurikulumTabsProps) {
    const getRoute = (routeName: string) => (typeof window !== 'undefined' && window.route ? window.route(routeName) : '#');

    const getTabClass = (tab: { name: string; routes: string[] }) =>
        `relative flex min-h-[55px] flex-col items-center justify-center px-2 py-3 text-xs font-medium transition-all duration-200 last:border-r-0 hover:bg-gray-50 ${
            tab.routes.includes(active)
                ? 'bg-blue-50 font-semibold text-blue-700 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-1 after:bg-blue-500'
                : 'text-gray-700 hover:text-blue-700'
        }`;

    const TabLink = ({ tab, className = '' }: { tab: { name: string; routes: string[] }; className?: string }) => (
        <Link href={getRoute(tab.routes[0])} className={className || getTabClass(tab)} title={tab.name} preserveScroll preserveState>
            <span className="line-clamp-2 px-1 text-center leading-tight break-words capitalize">{tab.name}</span>
        </Link>
    );

    return (
        <div className="bg-white">
            <div className="w-full">
                {/* Desktop View */}
                <div className="hidden lg:block">
                    <nav className="grid grid-cols-8 gap-0">{tabs?.slice(0, 8).map((tab) => <TabLink key={tab.name} tab={tab} />)}</nav>
                    <nav className="grid grid-cols-8 gap-0 border-t border-gray-100">
                        {tabs?.slice(8, 14).map((tab) => <TabLink key={tab.name} tab={tab} />)}
                    </nav>
                </div>

                {/* Tablet View */}
                <div className="hidden md:block lg:hidden">
                    <div className="scrollbar-hide overflow-x-auto">
                        <nav className="flex min-w-max">
                            {tabs?.map((tab) => (
                                <TabLink
                                    key={tab.name}
                                    tab={tab}
                                    className={getTabClass(tab)
                                        .replace('min-h-[55px]', 'min-h-[60px] min-w-[140px]')
                                        .replace('text-xs', 'text-sm')
                                        .replace('px-2', 'px-4')}
                                />
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Mobile View */}
                <div className="md:hidden">
                    <div className="px-4 py-3">
                        <select
                            className="w-full rounded-lg border border-gray-300 bg-white p-3 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                            value={tabs?.find((tab) => tab.routes.includes(active))?.routes[0] || ''}
                            onChange={(e) => {
                                if (e.target.value) {
                                    router.visit(getRoute(e.target.value), { preserveScroll: true, preserveState: true });
                                }
                            }}
                        >
                            {tabs?.map((tab) => (
                                <option key={tab.name} value={tab.routes[0]}>
                                    {tab.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}
