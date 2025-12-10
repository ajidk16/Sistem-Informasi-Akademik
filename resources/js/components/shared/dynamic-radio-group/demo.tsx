import { useState } from 'react';
import { DynamicRadioGroup } from '.';

export function SettingsForm() {
    const layoutOptions = [
        { id: 'r1', value: 'default', label: 'Default' },
        { id: 'r2', value: 'comfortable', label: 'Comfortable' },
        { id: 'r3', value: 'compact', label: 'Compact' },
    ];

    const themeOptions = [
        { id: 't1', value: 'light', label: 'Light Mode' },
        { id: 't2', value: 'dark', label: 'Dark Mode' },
        { id: 't3', value: 'system', label: 'System Default' },
    ];

    const [selectedLayout, setSelectedLayout] = useState<string>('comfortable');
    const [selectedTheme, setSelectedTheme] = useState<string>('system');

    return (
        <div className="space-y-8 p-8">
            <div>
                <h3 className="mb-2 text-lg font-medium">Layout</h3>
                <DynamicRadioGroup
                    options={layoutOptions}
                    defaultValue={selectedLayout}
                    onValueChange={(value) => setSelectedLayout(value)}
                    name="layout"
                />
                <p className="mt-2 text-sm text-muted-foreground">
                    Layout yang dipilih: <strong>{selectedLayout}</strong>
                </p>
            </div>

            <hr />

            <div>
                <h3 className="mb-2 text-lg font-medium">Theme</h3>
                <DynamicRadioGroup
                    options={themeOptions}
                    defaultValue={selectedTheme}
                    onValueChange={setSelectedTheme}
                    name="theme"
                    orientation="horizontal"
                />
                <p className="mt-2 text-sm text-muted-foreground">
                    Tema yang dipilih: <strong>{selectedTheme}</strong>
                </p>
            </div>
        </div>
    );
}
