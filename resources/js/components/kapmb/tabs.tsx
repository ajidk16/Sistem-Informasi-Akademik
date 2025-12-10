import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { router } from '@inertiajs/react';
import React from 'react';

interface KapmbTabsProps {
    children?: React.ReactNode;
}

const KapmbTabs: React.FC<KapmbTabsProps> = ({ children }) => {
    const tabs = [
        { value: 'gelombang', label: 'Gelombang PMB' },
        { value: 'daftar-presenter', label: 'Daftar Presenter' },
        { value: 'sumber-informasi', label: 'Sumber Informasi' },
        { value: 'prasyarat-formulir', label: 'Prasyarat Formulir' },
        { value: 'formulir-pmb', label: 'Formulir PMB' },
        { value: 'komponen-usm', label: 'Komponen USM' },
        { value: 'prodi-usm', label: 'Prodi-USM' },
        { value: 'prodi-wawancara', label: 'Prodi-Wawancara' },
        { value: 'status-awal', label: 'Status Awal' },
        { value: 'grades', label: 'PMB Grade' },
    ];

    const currentTab = (() => {
        const pathSegment = window.location.pathname.split('/').pop() || '';

        const validTab = tabs.find((tab) => tab.value === pathSegment);
        return validTab ? validTab.value : tabs[0].value;
    })();

    const handleTabChange = (value: string) => {
        router.get(`/dashboard/kapmb/setup-pmb/${value}`);
    };

    return (
        <Tabs value={currentTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="my-4 grid h-auto w-full grid-cols-5 gap-1 p-1 lg:grid-cols-10">
                {tabs.map((tab) => (
                    <TabsTrigger
                        key={tab.value}
                        value={tab.value}
                        className="px-2 py-1.5 text-xs whitespace-nowrap data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                    >
                        {tab.label}
                    </TabsTrigger>
                ))}
            </TabsList>

            {tabs.map((tab) => (
                <TabsContent key={tab.value} value={tab.value}>
                    {children}
                </TabsContent>
            ))}
        </Tabs>
    );
};

export default KapmbTabs;
