import React, { useState, useRef, useEffect } from 'react'
import  AppLayout  from '@/layouts/app-layout'
import { Head, Link, useForm, usePage } from '@inertiajs/react'
import { Header } from '@/components/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { PageProps } from '@/types/index'
import { Button } from '@/components/ui/button'
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react'
import { showSwal } from "@/utils/swal";
import { ChevronDown, ChevronRight } from 'lucide-react';

import { Role } from '@/types/master-data/roles'
import { Permission } from '@/types/master-data/permission'
import { Checkbox } from '@/components/ui/checkbox'


interface EditProps extends PageProps {
    role: Role;
    permissions: Record<string, string[]>; // Changed from Permission[] to Record<string, string[]>
}

// Type for permission tree node
interface PermissionTreeNode {
    label: string;
    children?: PermissionTreeNode[];
    permissions?: string[];
}

// Helper: Convert flat permission object to tree
function buildPermissionTree(permissions: Record<string, string[]>): PermissionTreeNode[] {
    const tree: PermissionTreeNode[] = [];
    Object.entries(permissions).forEach(([prefix, perms]) => {
        const [group, subgroup, subsubgroup] = prefix.split('.');
        let groupNode = tree.find((n) => n.label === group);
        if (!groupNode) {
            groupNode = { label: group, children: [] };
            tree.push(groupNode);
        }
        if (subgroup) {
            let subgroupNode = groupNode.children!.find((n) => n.label === subgroup);
            if (!subgroupNode) {
                subgroupNode = { label: subgroup, children: [] };
                groupNode.children!.push(subgroupNode);
            }
            if (subsubgroup) {
                let subsubNode = subgroupNode.children!.find((n) => n.label === subsubgroup);
                if (!subsubNode) {
                    subsubNode = { label: subsubgroup, permissions: [] };
                    subgroupNode.children!.push(subsubNode);
                }
                // Always assign array
                subsubNode.permissions = Array.isArray(perms) ? perms : (perms ? [perms] : []);
            } else {
                subgroupNode.permissions = Array.isArray(perms) ? perms : (perms ? [perms] : []);
            }
        } else {
            groupNode.permissions = Array.isArray(perms) ? perms : (perms ? [perms] : []);
        }
    });
    return tree;
}

interface TreePermissionProps {
    nodes: PermissionTreeNode[];
    selectedPermissions: string[];
    setSelectedPermissions: (perms: string[]) => void;
    parentKey?: string;
}

function TreePermission({ nodes, selectedPermissions, setSelectedPermissions, parentKey = '' }: TreePermissionProps) {
    const [open, setOpen] = useState<Record<string, boolean>>({});
    const toggle = (key: string, forceOpen?: boolean) => {
        setOpen((prev) => {
            // Jika forceOpen === false, tutup group
            if (forceOpen === false) return { ...prev, [key]: false };
            // Jika forceOpen === true, buka group
            if (forceOpen === true) return { ...prev, [key]: true };
            // Toggle biasa
            return { ...prev, [key]: !prev[key] };
        });
    };

    // Helper: select all permissions in a node (and its children)
    const getAllPermissions = (node: PermissionTreeNode): string[] => {
        let perms: string[] = [];
        if (node.permissions) perms = perms.concat(node.permissions);
        if (node.children) perms = perms.concat(node.children.flatMap(getAllPermissions));
        return perms;
    };

    return (
        <div className="space-y-2">
            {nodes.map((node, idx) => {
                const key = parentKey + node.label + idx;
                const label = node.label.replace(/[-_]/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase());
                // Jika node punya children, render expandable
                if (node.children) {
                    // All permissions in this group (for select all)
                    const allPerms = getAllPermissions(node);
                    const allChecked = allPerms.length > 0 && allPerms.every(p => selectedPermissions.includes(p));
                    const someChecked = allPerms.some(p => selectedPermissions.includes(p));
                    return (
                        <div key={key} className="border rounded-lg bg-white/80 shadow p-4">
                            <div className="flex items-center cursor-pointer select-none mb-2">
                                <span className="mr-2" onClick={() => toggle(key)}>
                                    {open[key] ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                </span>
                                <span className="font-bold  text-blue-400 flex-1" onClick={() => toggle(key)}>{label}</span>
                                <IndeterminateCheckbox
                                    checked={allChecked}
                                    indeterminate={!allChecked && someChecked}
                                    onChange={e => {
                                        const checked = e.target.checked;
                                        let newSelected = selectedPermissions;
                                        if (checked) {
                                            newSelected = Array.from(new Set([...selectedPermissions, ...allPerms]));
                                            toggle(key, true); // open group if checked
                                        } else {
                                            newSelected = selectedPermissions.filter(p => !allPerms.includes(p));
                                            toggle(key, false); // close group if unchecked
                                        }
                                        setSelectedPermissions(newSelected);
                                    }}
                                />
                                <span className="ml-2 text-xs text-gray-400">Select All</span>
                            </div>
                            {open[key] && (
                                <div className="space-y-2">
                                    <TreePermission nodes={node.children} selectedPermissions={selectedPermissions} setSelectedPermissions={setSelectedPermissions} parentKey={key} />
                                    {/* Jika ada permission di level ini, render satu baris */}
                                    {node.permissions && node.permissions.length > 0 && (
                                        <PermissionRow
                                            label={label}
                                            permissions={node.permissions}
                                            selectedPermissions={selectedPermissions}
                                            setSelectedPermissions={setSelectedPermissions}
                                            showSelectAll
                                            forceOpenParent={() => toggle(key, true)}
                                        />
                                    )}
                                </div>
                            )}
                        </div>
                    );
                }
                // Jika node tidak punya children dan permissions > 0, render satu baris modern
                if (node.permissions && node.permissions.length > 0) {
                    return (
                        <PermissionRow
                            key={key}
                            label={label}
                            permissions={node.permissions}
                            selectedPermissions={selectedPermissions}
                            setSelectedPermissions={setSelectedPermissions}
                            showSelectAll={true}
                        />
                    );
                }
                return null;
            })}
        </div>
    );
}

interface PermissionRowProps {
    label: string;
    permissions: string[];
    selectedPermissions: string[];
    setSelectedPermissions: (perms: string[]) => void;
    showSelectAll?: boolean;
    forceOpenParent?: () => void;
}

function PermissionRow({ label, permissions, selectedPermissions, setSelectedPermissions, showSelectAll, forceOpenParent }: PermissionRowProps) {
    const allChecked = permissions.length > 0 && permissions.every(p => selectedPermissions.includes(p));
    const someChecked = permissions.some(p => selectedPermissions.includes(p));
    return (
        <div className="flex items-center border-b last:border-b-0 py-2 px-2 hover:bg-blue-50 rounded transition-all">
            <div className="w-48 min-w-[8rem] font-medium text-gray-700 text-base flex items-center">
                {label}
                {showSelectAll && permissions.length > 1 && (
                    <IndeterminateCheckbox
                        className="ml-2"
                        checked={allChecked}
                        indeterminate={!allChecked && someChecked}
                        onChange={e => {
                            const checked = e.target.checked;
                            let newSelected = selectedPermissions;
                            if (checked) {
                                newSelected = Array.from(new Set([...selectedPermissions, ...permissions]));
                                if (forceOpenParent) forceOpenParent();
                            } else {
                                newSelected = selectedPermissions.filter(p => !permissions.includes(p));
                            }
                            setSelectedPermissions(newSelected);
                        }}
                    />
                )}
            </div>
            <div className="flex flex-row flex-wrap gap-x-8 gap-y-2 flex-1">
                {permissions.map((perm) => {
                    const permLabel = perm.split('.').slice(-1)[0].replace(/[-_]/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase());
                    return (
                        <label key={perm} className="flex items-center gap-2 text-gray-700 text-base">
                            <Checkbox
                                id={`perm-${label}-${perm}`}
                                checked={selectedPermissions.includes(perm)}
                                onCheckedChange={(checked: boolean) => {
                                    let permissionIds = selectedPermissions;
                                    if (checked) {
                                        permissionIds = [...permissionIds, perm];
                                        if (forceOpenParent) forceOpenParent();
                                    } else {
                                        permissionIds = permissionIds.filter((name: string) => name !== perm);
                                    }
                                    setSelectedPermissions(permissionIds);
                                }}
                            />
                            <span>{permLabel}</span>
                        </label>
                    );
                })}
            </div>
        </div>
    );
}

// Custom Checkbox with indeterminate support
interface IndeterminateCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    indeterminate?: boolean;
}
const IndeterminateCheckbox = React.forwardRef<HTMLInputElement, IndeterminateCheckboxProps>(({ indeterminate, ...props }, ref) => {
    const defaultRef = useRef<HTMLInputElement>(null);
    const resolvedRef = (ref as React.RefObject<HTMLInputElement>) || defaultRef;
    useEffect(() => {
        if (resolvedRef.current) {
            resolvedRef.current.indeterminate = !!indeterminate;
        }
    }, [resolvedRef, indeterminate]);
    return <input type="checkbox" ref={resolvedRef} {...props} />;
});

export default function Edit() {
    const { role, permissions } = usePage<EditProps>().props
    const { data, setData, post, processing, errors } = useForm({
        name: role.name,
        selectedPermissions: role.permissions.map((permission : Permission) => permission.name),
        _method: 'put'
    })

    const storeData = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        post(route('authorization.roles.update', role.id), {
            onSuccess: () => {
                showSwal({
                        title: "Success!",
                        text: "Data created successfully!",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
            },
        });
    }

    return (
        <>
            <Head title="Ubah Akses Group"/>
            <div className="w-full">
                <Header title="Ubah Data Akses Group" subtitle="Halaman ini digunakan untuk mengubah data akses group pengguna"/>
                <div className="p-6">
                    <Card>
                        <CardHeader>
                        <CardTitle>
                                Ubah Akses Group
                            </CardTitle>
                            <CardDescription>
                                Form ini digunakan untuk mengubah data akses group
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <form onSubmit={storeData}>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama Akses Group</Label>
                                        <Input type="text" autoComplete="off" name="name" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder="Masukan nama akses group"/>
                                        <p className="text-red-500 text-xs">{errors.name}</p>
                                    </div>
                                    <div className='mb-4 flex flex-col gap-2'>
                                        <Label>Hak Akses</Label>
                                        <div className="mb-4">
                                            <TreePermission
                                                nodes={buildPermissionTree(permissions)}
                                                selectedPermissions={data.selectedPermissions}
                                                setSelectedPermissions={(perms: string[]) => setData('selectedPermissions', perms)}
                                            />
                                        </div>
                                        <p className="text-red-500 text-xs">{errors.selectedPermissions}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="danger" asChild>
                                            <Link href='/dashboard/authorization/roles'><ArrowLeft/> Kembali</Link>
                                        </Button>
                                        <Button variant="default" type="submit" disabled={processing}>
                                            {processing ? <LoaderCircle className="animate-spin" /> : <Save /> } Simpan Data
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    )
}

Edit.layout = (page : React.ReactNode) => <AppLayout children={page} />
