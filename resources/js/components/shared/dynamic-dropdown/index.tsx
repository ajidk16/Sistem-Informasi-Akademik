import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import React from 'react';

export type MenuNode =
    | {
          type: 'item';
          label: React.ReactNode;
          shortcut?: React.ReactNode;
          disabled?: boolean;
          onSelect?: () => void;
      }
    | {
          type: 'group';
          label?: React.ReactNode;
          items: MenuNode[];
      }
    | {
          type: 'separator';
      }
    | {
          type: 'sub';
          label: React.ReactNode;
          items: MenuNode[];
      }
    | {
          type: 'label';
          label: React.ReactNode;
      };

type Props = {
    items: MenuNode[];
    triggerLabel?: React.ReactNode;
    triggerVariant?: React.ComponentProps<typeof Button>['variant'];
    contentClassName?: string;
    align?: 'start' | 'end' | 'center';
    size?: 'default' | 'sm' | 'lg' | 'icon' | 'input';
};

export const DynamicDropdown: React.FC<Props> = ({
    items,
    size,
    triggerLabel = 'Open',
    triggerVariant = 'outline',
    contentClassName,
    align = 'start',
}) => {
    const renderNodes = (nodes: MenuNode[], path = ''): React.ReactNode[] =>
        nodes.map((node, idx) => {
            const key = `${path}/${idx}-${node.type}`;

            switch (node.type) {
                case 'item': {
                    return (
                        <DropdownMenuItem
                            key={key}
                            disabled={node.disabled}
                            onSelect={() => {
                                // call provided callback if any
                                node.onSelect?.();
                            }}
                        >
                            {node.label}
                            {node.shortcut ? <DropdownMenuShortcut>{node.shortcut}</DropdownMenuShortcut> : null}
                        </DropdownMenuItem>
                    );
                }

                case 'group': {
                    return (
                        <DropdownMenuGroup key={key}>
                            {node.label ? <DropdownMenuLabel>{node.label}</DropdownMenuLabel> : null}
                            {renderNodes(node.items, key)}
                        </DropdownMenuGroup>
                    );
                }

                case 'separator': {
                    return <DropdownMenuSeparator key={key} />;
                }

                case 'sub': {
                    return (
                        <DropdownMenuSub key={key}>
                            <DropdownMenuSubTrigger>{node.label}</DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuSubContent>{renderNodes(node.items, key)}</DropdownMenuSubContent>
                            </DropdownMenuPortal>
                        </DropdownMenuSub>
                    );
                }

                case 'label': {
                    return <DropdownMenuLabel key={key}>{node.label}</DropdownMenuLabel>;
                }

                default:
                    return null;
            }
        });

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button size={size} variant={triggerVariant}>
                    {triggerLabel}
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className={contentClassName} align={align}>
                {renderNodes(items)}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default DynamicDropdown;
