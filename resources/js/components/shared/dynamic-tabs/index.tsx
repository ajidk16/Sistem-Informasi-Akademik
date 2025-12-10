import React from 'react';
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

interface TabItem {
    id: string;
    label: string;
    content: React.ReactNode;
}

interface DynamicTabsProps {
    tabs: TabItem[];
    defaultTab?: string;
    className?: string;
}

export default function DynamicTabs({ 
    tabs, 
    defaultTab, 
    className = "mx-4 my-6 space-y-6" 
}: DynamicTabsProps) {
    const defaultValue = defaultTab || tabs[0]?.id;

    if (!tabs || tabs.length === 0) {
        return null;
    }

    return (
        <Tabs defaultValue={defaultValue} className={className}>
            <div className="rounded-lg border border-gray-200 bg-white p-1 shadow-none dark:border-gray-700 dark:bg-gray-800 sm:block md:block lg:block">
                {/* Mobile Dropdown */}
                <div className="block sm:hidden">
                    <Select defaultValue={defaultValue}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Pilih tab" />
                        </SelectTrigger>
                        <SelectContent>
                            {tabs.map((tab) => (
                                <SelectItem
                                    key={tab.id} 
                                    value={tab.id}
                                    onSelect={() => {
                                        const tabElement = document.querySelector(`[value="${tab.id}"]`) as HTMLElement;
                                        tabElement?.click();
                                    }}
                                >
                                    {tab.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Desktop Tabs */}
                <div className="hidden sm:block">
                    <TabsList className={`grid w-full grid-cols-1 gap-1 bg-transparent sm:grid-cols-${Math.min(tabs.length, 3)} lg:grid-cols-${Math.min(tabs.length, 3)}`}>
                        {tabs.map((tab) => (
                            <TabsTrigger
                                key={tab.id}
                                value={tab.id}
                                className="font-medium transition-all duration-200 data-[state=active]:bg-blue-700 data-[state=active]:text-white data-[state=inactive]:text-gray-700 dark:data-[state=inactive]:text-gray-400"
                            >
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </div>
            </div>

            {tabs.map((tab) => (
                <TabsContent key={tab.id} value={tab.id} className="space-y-4">
                    {tab.content}
                </TabsContent>
            ))}
        </Tabs>
    );
}