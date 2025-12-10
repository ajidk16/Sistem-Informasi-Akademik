import DynamicDropdown, { MenuNode } from ".";

const menuData: MenuNode[] = [
    { type: 'label', label: 'My Account' },
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Profile',
                shortcut: '⇧⌘P',
                onSelect: () => alert('Profile clicked'),
            },
            {
                type: 'item',
                label: 'Billing',
                shortcut: '⌘B',
                onSelect: () => alert('Billing clicked'),
            },
            {
                type: 'item',
                label: 'Settings',
                shortcut: '⌘S',
                onSelect: () => alert('Settings clicked'),
            },
            {
                type: 'item',
                label: 'Keyboard shortcuts',
                shortcut: '⌘K',
                onSelect: () => alert('Shortcuts clicked'),
            },
        ],
    },
    { type: 'separator' },
    {
        type: 'group',
        items: [
            {
                type: 'item',
                label: 'Team',
                onSelect: () => alert('Team clicked'),
            },
            {
                type: 'sub',
                label: 'Invite users',
                items: [
                    { type: 'item', label: 'Email', onSelect: () => alert('Email') },
                    { type: 'item', label: 'Message', onSelect: () => alert('Message') },
                    { type: 'separator' },
                    { type: 'item', label: 'More...', onSelect: () => alert('More') },
                ],
            },
            {
                type: 'item',
                label: 'New Team',
                shortcut: '⌘+T',
                onSelect: () => alert('New Team'),
            },
        ],
    },
    { type: 'separator' },
    { type: 'item', label: 'GitHub', onSelect: () => window.open('https://github.com', '_blank') },
    { type: 'item', label: 'Support', onSelect: () => alert('Support clicked') },
    { type: 'item', label: 'API', disabled: true },
    { type: 'separator' },
    { type: 'item', label: 'Log out', shortcut: '⇧⌘Q', onSelect: () => alert('Logged out') },
];

export default function DemoDropdown() {
    return (
        <div style={{ padding: 24 }}>
            <DynamicDropdown items={menuData} triggerLabel="Open" />
        </div>
    );
}
