import { AppContent } from '@/components/app-content';
import { AppNavbar } from '@/components/app-navbar';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { PWAInstallPrompt } from '@/components/PWAInstallPrompt';
import { Toaster } from '@/components/ui/sonner';
import i18n from '@/i18n';
import { usePage } from '@inertiajs/react';
import React, { type PropsWithChildren } from 'react';

type BreadcrumbItem = {
    title: string;
    href: string;
};

export default function AppSidebarLayout({ children, breadcrumbs = [] }: PropsWithChildren<{ breadcrumbs?: BreadcrumbItem[] }>) {
    // Pastikan locale bertipe string
    const rawLocale = usePage().props.locale;
    const locale = typeof rawLocale === 'string' ? rawLocale : 'id';
    React.useEffect(() => {
        if (locale && i18n.language !== locale) {
            i18n.changeLanguage(locale);
        }
    }, [locale]);
    return (
        <AppShell variant="sidebar">
            <AppSidebar />

            <AppContent variant="sidebar" className="overflow-x-hidden">
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                {children}
            </AppContent>
            <main className="w-full overflow-x-hidden">
                <header className="flex h-14 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                    <AppNavbar />
                </header>
                <div>{children}</div>
            </main>

            {/* PWA Install Prompt */}
            <PWAInstallPrompt />
            <Toaster richColors position="top-center" duration={5000} />
        </AppShell>
    );
}
