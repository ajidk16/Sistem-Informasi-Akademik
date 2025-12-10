import React from 'react'
import  AppLayout  from '@/layouts/app-layout'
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
import { User } from '@/types'
import { showSwal } from "@/utils/swal";
import { Switch } from "@/components/ui/switch"
import { UserRole } from '@/types/master-data/user-roles'
import { UserProdi } from '@/types/master-data/user-roles'
import { UserKampus } from '@/types/master-data/user-roles'
import { UserFakultas } from '@/types/master-data/user-roles'
import { Prodi } from '@/types/master-data/prodi'
import { Kampus } from '@/types/master-data/kampus'
import { Fakultas } from '@/types/master-data/fakultas'


interface EditProps extends PageProps {
    user: User;
    prodi: Prodi[];
    kampus: Kampus[];
    fakultas: Fakultas[];
    roles: Role[];
    user_roles: UserRole[];
}

export default function Edit() {
    const { user, roles,prodi,kampus,fakultas } = usePage<EditProps>().props
    const { data, setData, post, processing, errors, reset } = useForm({
        name: user.name,
        username: user.username,
        email: user.email,
        status: user.status,
        password: '',
        password_confirmation: '',
        selectedRoles: user.user_roles.map((role: UserRole) => role.name),
        selectedProdi: user.user_prodi.map((prodi: UserProdi) => prodi.id),
        selectedKampus: user.user_kampus.map((kampus: UserKampus) => kampus.id),
        selectedFakultas: user.user_fakultas.map((fakultas: UserFakultas) => fakultas.id),
        _method: 'put'
    });


    const storeData = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        post(route('authorization.users.update', user.id), {
            onSuccess: () => {
                showSwal({
                            title: "Success!",
                            text: "Data Berhasil disimpan!",
                            icon: "success",
                            showConfirmButton: false,
                            timer: 1500,
                        });
                reset()
            },
        });
    }

    return (
        <>
            <Head title="Ubah Pengguna"/>
            <div className="w-full">
                <Header title="Ubah Data Pengguna" subtitle="Halaman ini digunakan untuk mengubah data pengguna"/>
                <div className="p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                Ubah Pengguna
                            </CardTitle>
                            <CardDescription>
                                Form ini digunakan untuk mengubah data pengguna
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
                                        <Input type="text" autoComplete='off' value={data.username} onChange={(e) => setData('username', e.target.value)} placeholder='Masukan username pengguna' />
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
                                                                onCheckedChange={checked => {
                                                                    const rolesIds = roles.map(role => role.name);
                                                                    setData('selectedRoles', checked ? rolesIds : []);
                                                                }}
                                                                checked={data.selectedRoles.length === roles.length}
                                                                />
                                                        </TableHead>
                                                        <TableHead>Nama Akses Group</TableHead>
                                                        {/* <TableHead>Hak Akses</TableHead> */}
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {roles.map((role, i) => (
                                                        <TableRow key={i}>
                                                            <TableCell className="w-[50px] text-center">
                                                                <Checkbox
                                                                    checked={data.selectedRoles.includes(role.name)}
                                                                    onCheckedChange={checked => {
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
                                     <div className='mb-4 flex flex-col gap-2'>
                                        <Label>Fakultas</Label>
                                        <TableCard>
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead className="w-[50px] text-center">
                                                            <Checkbox
                                                                onCheckedChange={checked => {
                                                                    const fakultasId = fakultas.map(f => f.id);
                                                                    setData('selectedFakultas', checked ? fakultasId : []);
                                                                }}
                                                                checked={data.selectedFakultas.length === fakultas.length}
                                                                />
                                                        </TableHead>
                                                        <TableHead>Nama Akses Fakultas</TableHead>
                                                        {/* <TableHead>Hak Akses</TableHead> */}
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {fakultas.map((f, i) => (
                                                        <TableRow key={i}>
                                                            <TableCell className="w-[50px] text-center">
                                                                <Checkbox
                                                                    checked={data.selectedFakultas.includes(f.id)}
                                                                    onCheckedChange={checked => {
                                                                        let fakultasIds = data.selectedFakultas;
                                                                        if (checked) {
                                                                        fakultasIds = [...fakultasIds, f.id];
                                                                        } else {
                                                                        fakultasIds = fakultasIds.filter((name) => name !== f.id);
                                                                        }
                                                                        setData('selectedFakultas', fakultasIds);
                                                                    }}
                                                                    id={`role-${i}`}
                                                                    />
                                                            </TableCell>
                                                            <TableCell>{f.nama_fakultas}</TableCell>


                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableCard>
                                        <p className="text-red-500 text-xs">{errors.selectedRoles}</p>
                                    </div>
                                     <div className='mb-4 flex flex-col gap-2'>
                                        <Label>Kampus</Label>
                                        <TableCard>
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead className="w-[50px] text-center">
                                                            <Checkbox
                                                                onCheckedChange={checked => {
                                                                    const kampusId = kampus.map(f => f.id);
                                                                    setData('selectedKampus', checked ? kampusId : []);
                                                                }}
                                                                checked={data.selectedKampus.length === kampus.length}
                                                                />
                                                        </TableHead>
                                                        <TableHead>Nama Akses Kampus</TableHead>
                                                        {/* <TableHead>Hak Akses</TableHead> */}
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {kampus.map((k, i) => (
                                                        <TableRow key={i}>
                                                            <TableCell className="w-[50px] text-center">
                                                                <Checkbox
                                                                    checked={data.selectedKampus.includes(k.id)}
                                                                    onCheckedChange={checked => {
                                                                        let kampusIds = data.selectedKampus;
                                                                        if (checked) {
                                                                        kampusIds = [...kampusIds, k.id];
                                                                        } else {
                                                                        kampusIds = kampusIds.filter((kampus_id) => kampus_id !== k.id);
                                                                        }
                                                                        setData('selectedKampus', kampusIds);
                                                                    }}
                                                                    id={`role-${i}`}
                                                                    />
                                                            </TableCell>
                                                            <TableCell>{k.nama}</TableCell>


                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableCard>
                                        <p className="text-red-500 text-xs">{errors.selectedKampus}</p>
                                    </div>
                                     <div className='mb-4 flex flex-col gap-2'>
                                        <Label>Prodi</Label>
                                        <TableCard>
                                            <Table>
                                                <TableHeader>
                                                    <TableRow>
                                                        <TableHead className="w-[50px] text-center">
                                                            <Checkbox
                                                                onCheckedChange={checked => {
                                                                    const prodiId = prodi.map(f => f.id);
                                                                    setData('selectedProdi', checked ? prodiId : []);
                                                                }}
                                                                checked={data.selectedProdi.length === fakultas.length}
                                                                />
                                                        </TableHead>
                                                        <TableHead>Nama Akses Prodi</TableHead>
                                                        {/* <TableHead>Hak Akses</TableHead> */}
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {prodi.map((k, i) => (
                                                        <TableRow key={i}>
                                                            <TableCell className="w-[50px] text-center">
                                                                <Checkbox
                                                                    checked={data.selectedProdi.includes(k.id)}
                                                                    onCheckedChange={checked => {
                                                                        let prodiIds = data.selectedProdi;
                                                                        if (checked) {
                                                                        prodiIds = [...prodiIds, k.id];
                                                                        } else {
                                                                        prodiIds = prodiIds.filter((name) => name !== k.id);
                                                                        }
                                                                        setData('selectedProdi', prodiIds);
                                                                    }}
                                                                    id={`role-${i}`}
                                                                    />
                                                            </TableCell>
                                                            <TableCell>{k.nama_prodi}</TableCell>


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

Edit.layout = (page : React.ReactNode) => <AppLayout children={page} />
