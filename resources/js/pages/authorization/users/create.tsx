import React,{ useEffect }  from 'react'
import AppLayout  from '@/layouts/app-layout'
import { Head, Link, useForm, usePage } from '@inertiajs/react'
import { Header } from '@/components/header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableCard } from '@/components/ui/table'
import { PageProps } from '@/types/index'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { ArrowLeft, LoaderCircle, Save } from 'lucide-react'

import { Role } from '@/types/master-data/roles'
import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch"

interface CreateProps extends PageProps {
    roles: Role[],
}

export default function Create() {
    const { roles } = usePage<CreateProps>().props
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        name: '',
        status: 1,
        email: '',
        password: '',
        password_confirmation: '',
        selectedRoles: [] as string[],
    })


    const storeData = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        post(route('authorization.users.store'), {
            onSuccess: () => {
                 showSwal({
                        title: "Success!",
                        text: "Data created successfully!",
                        icon: "success",
                        showConfirmButton: false,
                        timer: 1500,
                    });
                reset()
            },
        });
    }

    useEffect(() => {
        if (!window.Echo) return;

        window.Echo.channel('read-rfid-channel')
            .listen('.ReadRfidEvent', (e: any) => {        // <-- pakai DOT di depan
                console.log( e,"Response");
                // setData('name',e.uuid);
            });

        return () => window.Echo.leave('read-rfid-channel');
    }, []);
    return (
        <>
            <Head title="Tambah Pengguna"/>
            <div className="w-full">
                <Header title="Tambah Data Pengguna" subtitle="Halaman ini digunakan untuk menambahkan data pengguna"/>
                <div className="p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                Tambah Pengguna
                            </CardTitle>
                            <CardDescription>
                                Form ini digunakan untuk menambahkan data pengguna
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="w-full">
                                <form onSubmit={storeData}>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Nama</Label>
                                        <Input type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} placeholder='Masukan nama pengguna'/>
                                        <p className="text-red-500 text-xs">{errors.name}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Username</Label>
                                        <Input type="text" value={data.username} onChange={(e) => setData('username', e.target.value)} placeholder='Masukan username pengguna' />
                                        <p className="text-red-500 text-xs">{errors.username}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Email</Label>
                                        <Input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} placeholder='Masukan email pengguna'/>
                                        <p className="text-red-500 text-xs">{errors.email}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Password</Label>
                                        <Input type="password" value={data.password} onChange={(e) => setData('password', e.target.value)} placeholder='Masukan password pengguna'/>
                                        <p className="text-red-500 text-xs">{errors.password}</p>
                                    </div>
                                    <div className="mb-4 flex flex-col gap-2">
                                        <Label>Password Confirmation</Label>
                                        <Input type="password" value={data.password_confirmation} onChange={(e) => setData('password_confirmation', e.target.value)} placeholder='Masukan password confirmation pengguna'/>
                                        <p className="text-red-500 text-xs">{errors.password_confirmation}</p>
                                    </div>
                                    <div className='mb-4 flex flex-col gap-2'>
                                        <Label>Hak Akses Pengguna</Label>
                                        <TableCard>
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead className="w-[50px] text-center">
                                                            <Checkbox
                                                    checked={data.selectedRoles.length === roles.length}
                                                    onCheckedChange={(checked) => {
                                                        const rolesIds = roles.map(role => role.name);
                                                        setData('selectedRoles', checked ? rolesIds : []);
                                                    }}
                                                    />
                                                        </TableHead>
                                                        <TableHead>Nama Akses Group</TableHead>
                                                        {/*<TableHead>Hak Akses</TableHead> */}
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {roles.map((role, i) => (
                                                        <TableRow key={i}>
                                                            <TableCell className="w-[50px] text-center">
                                                                <Checkbox
                                                                checked={data.selectedRoles.includes(role.name)}
                                                                onCheckedChange={(checked) => {
                                                                    let roleIds = data.selectedRoles;
                                                                    if (checked) {
                                                                    roleIds = [...roleIds, role.name];
                                                                    } else {
                                                                    roleIds = roleIds.filter((name) => name !== role.name);
                                                                    }
                                                                    setData('selectedRoles', roleIds);
                                                                }}
                                                                id={`role-${i}`}
                                                                />
                                                            </TableCell>
                                                            <TableCell>{role.name}</TableCell>
                                                            {/* <TableCell>
                                                                <div className="flex flex-wrap gap-2">
                                                                    {role.permissions.map((permission, i) => (
                                                                        <Badge variant='default' key={i}>{permission.name}</Badge>
                                                                    ))}
                                                                </div>
                                                            </TableCell> */}
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableCard>
                                        <p className="text-red-500 text-xs">{errors.selectedRoles}</p>
                                    </div>
                                     <div className="mb-4 flex flex-col gap-2">
                                        <Label>Status </Label>
                                        <Switch
                                            checked={data.status === 1}
                                            onCheckedChange={checked => setData('status', checked ? 1 : 0)}
                                        />
                                        <p className="text-red-500 text-xs">{errors.status}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="danger" asChild>
                                            <Link href='/dashboard/authorization/users'><ArrowLeft/> Kembali</Link>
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

Create.layout = (page : React.ReactNode) => <AppLayout children={page} />
