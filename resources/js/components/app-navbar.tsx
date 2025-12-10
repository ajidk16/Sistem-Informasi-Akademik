import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { showSwal } from '@/utils/swal';
import { Link, router, usePage } from '@inertiajs/react';
import React from 'react';
import { toast } from 'sonner';

export function AppNavbar() {
    // destructuring the usePage hook from Inertia
    const { url, props } = usePage();
    const currentLocale = (props.locale as string) || 'id';

    const BreadcrumbItems = [
        {
            name: 'Dashboard',
            isActive: url === '/dashboard',
            href: route('dashboard'),
        },
        {
            name: 'KaPMB',
            isActive: url.startsWith('/dashboard/kapmb'),
            subItems: [
                {
                    name: 'Gelombang',
                    isActive: url.startsWith('/dashboard/kapmb/setup-pmb/gelombang'),
                    href: route('kapmb.setup-pmb.gelombang.index'),
                },
                {
                    name: 'Data Presenter',
                    isActive: url.startsWith('/dashboard/kapmb/setup-pmb/daftar-presenter'),
                    href: route('kapmb.setup-pmb.daftar-presenter.index'),
                },
                {
                    name: 'Sumber Informasi',
                    isActive: url.startsWith('/dashboard/kapmb/setup-pmb/sumber-informasi'),
                    href: route('kapmb.setup-pmb.sumber-informasi.index'),
                },
                {
                    name: 'Persyaratan Formulir',
                    isActive: url.startsWith('/dashboard/kapmb/setup-pmb/prasyarat-formulir'),
                    href: route('kapmb.setup-pmb.prasyarat-formulir.index'),
                },
                {
                    name: 'Formulir Pmb',
                    isActive: url.startsWith('/dashboard/kapmb/setup-pmb/formulir-pmb'),
                    href: route('kapmb.setup-pmb.formulir-pmb.index'),
                },
                {
                    name: 'Penentuan Kelulusan',
                    isActive: url.startsWith('/dashboard/kapmb/penentuan-kelulusan'),
                    href: route('kapmb.penentuan-kelulusan.index'),
                },
            ],
        },
        {
            name: 'PMB',
            isActive: url.startsWith('/dashboard/pmb'),
            subItems: [
                {
                    name: 'Pembayaran Formulir',
                    isActive: url.startsWith('/dashboard/pmb/pembayaran-formulir'),
                    href: route('pmb.pembayaran-formulir.index'),
                },
                {
                    name: 'Formulir PMB',
                    isActive: url.startsWith('/dashboard/pmb/formulir-pmb'),
                    href: route('pmb.formulir-pmb.index'),
                },
            ],
        },
        {
            name: 'Baa',
            isActive:
                url.startsWith('/dashboard/baa/mahasiswa-baru') ||
                url.startsWith('/dashboard/baa/status-semester') ||
                url.startsWith('/dashboard/baa/pembagian-kelas') ||
                url.startsWith('/dashboard/baa/ijazah-transkrip') ||
                url.startsWith('/dashboard/baa/kartu-tanda-mahasiswa') ||
                url.startsWith('/dashboard/baa/hitung-ipk') ||
                url.startsWith('/dashboard/baa/status-keluar'),
            subItems: [
                {
                    name: 'Mahasiswa Baru',
                    isActive: url.startsWith('/dashboard/baa/mahasiswa-baru'),
                    href: route('baa.mahasiswa-baru.index'),
                },

                {
                    name: 'Pembagian Kelas',
                    isActive: url.startsWith('/dashboard/baa/pembagian-kelas'),
                    href: route('baa.pembagian-kelas.index'),
                },
                {
                    name: 'Ijazah & Transkrip',
                    isActive: url.startsWith('/dashboard/baa/ijazah-transkrip'),
                    href: route('baa.ijazah-transkrip.index'),
                },
                {
                    name: 'Hitung IPK',
                    isActive: url.startsWith('/dashboard/baa/hitung-ipk'),
                    href: route('baa.hitung-ipk.index'),
                },
                {
                    name: 'Kartu Tanda Mahasiswa',
                    isActive: url.startsWith('/dashboard/baa/kartu-tanda-mahasiswa'),
                    href: route('baa.kartu-tanda-mahasiswa.index'),
                },
                {
                    name: 'Status Keluar',
                    isActive: url.startsWith('/dashboard/baa/status-keluar'),
                    href: route('baa.status-keluar.index'),
                    subItems: [
                        {
                            name: 'Tambah',
                            isActive: url.startsWith('/dashboard/baa/status-keluar/create'),
                            href: route('baa.status-keluar.create'),
                        },
                    ]
                },
                {
                    name: 'Status Semester',
                    isActive: url.startsWith('/dashboard/baa/status-semester'),
                    href: route('baa.status-semester.index'),
                },
            ],
        },
        {
            name: 'KaBaa',
            isActive: url.startsWith('/dashboard/kabaa/tahun-akademik'),
            subItems: [
                {
                    name: 'Tahun Akademik',
                    isActive: url.startsWith('/dashboard/kabaa/tahun-akademik'),
                    href: route('kabaa.tahun-akademik.index'),
                },
            ],
        },
        {
            name: 'Prodi',
            isActive: url.startsWith('/dashboard/prodi'),
            subItems: [
                {
                    name: 'Penjadwalan UTS',
                    isActive: url.startsWith('/dashboard/prodi/penjadwalan/uts'),
                    href: route('prodi.penjadwalan.uts.index'),
                },
                {
                    name: 'Penjadwalan UAS',
                    isActive: url.startsWith('/dashboard/prodi/penjadwalan/uas'),
                    href: route('prodi.penjadwalan.uas.index'),
                },
            ],
        },

        {
            name: 'Role & Permission',
            isActive:
                url.startsWith('/dashboard/authorization/roles') ||
                url.startsWith('/dashboard/authorization/permissions') ||
                url.startsWith('/dashboard/authorization/users') ||
                url.startsWith('/dashboard/authorization/rfid'),
            subItems: [
                {
                    name: 'Roles',
                    isActive: url.startsWith('/dashboard/authorization/roles'),
                    href: route('authorization.roles.index'),
                },

                {
                    name: 'Permissions',
                    isActive: url.startsWith('/dashboard/authorization/permissions'),
                    href: route('authorization.permissions.index'),
                },
                {
                    name: 'Users',
                    isActive: url.startsWith('/dashboard/authorization/users'),
                    href: route('authorization.users.index'),
                },
                {
                    name: 'RFID',
                    isActive:
                        url.startsWith('/dashboard/authorization/rfid/logs') ||
                        url.startsWith('/dashboard/authorization/rfid/device'),
                    subItems: [
                        {
                            name: 'Logs',
                            isActive: url.startsWith('/dashboard/authorization/rfid/logs'),
                            href: route('authorization.rfid.logs.index'),
                        },
                    ]
                }

            ],
        },
        {
            name: 'Master Data',
            isActive:
                url.startsWith('/dashboard/master-data/jenis-arsip') ||
                url.startsWith('/dashboard/master-data/ip-address') ||
                url.startsWith('/dashboard/master-data/kelompok') ||
                url.startsWith('/dashboard/master-data/program') ||
                url.startsWith('/dashboard/master-data/identitas/universitas') ||
                url.startsWith('/dashboard/master-data/identitas/google-captcha') ||
                url.startsWith('/dashboard/master-data/identitas/email') ||
                url.startsWith('/dashboard/master-data/identitas/config') ||
                url.startsWith('/dashboard/master-data/identitas/sistem') ||
                url.startsWith('/dashboard/master-data/identitas/wa-gateway') ||
                url.startsWith('/dashboard/master-data/rekening') ||
                url.startsWith('/dashboard/master-data/fakultas') ||
                url.startsWith('/dashboard/master-data/kampus') ||
                url.startsWith('/dashboard/master-data/ruang') ||
                url.startsWith('/dashboard/master-data/ruang') ||
                url.startsWith('/dashboard/master-data/golongan') ||
                url.startsWith('/dashboard/master-data/referensi/jenjang') ||
                url.startsWith('/dashboard/master-data/referensi/unit-organisasi') ||
                url.startsWith('/dashboard/master-data/referensi/jenis-pegawai') ||
                url.startsWith('/dashboard/master-data/referensi/posisi-pegawai') ||
                url.startsWith('/dashboard/master-data/referensi/status-pegawai') ||
                url.startsWith('/dashboard/master-data/referensi/agama') ||
                url.startsWith('/dashboard/master-data/referensi/payment-gateway') ||
                url.startsWith('/dashboard/master-data/referensi/pendidikan-terakhir') ||
                url.startsWith('/dashboard/master-data/referensi/biaya-studi') ||
                url.startsWith('/dashboard/master-data/referensi/jenis-sekolah') ||
                url.startsWith('/dashboard/master-data/biaya-potongan') ||
                url.startsWith('/dashboard/master-data/matakuliah'),

            subItems: [
                {
                    name: 'Ip Address',
                    isActive: url.startsWith('/dashboard/master-data/ip-address'),
                    href: route('master-data.ip-address.index'),
                },

                {
                    name: 'Jenis Arsip',
                    isActive: url.startsWith('/dashboard/master-data/jenis-arsip'),
                    href: route('master-data.jenis-arsip.index'),
                },
                {
                    name: 'Identitas Universitas',
                    isActive:
                        url.startsWith('/dashboard/master-data/identitas/universitas') ||
                        url.startsWith('/dashboard/master-data/identitas/sistem') ||
                        url.startsWith('/dashboard/master-data/identitas/google-captcha') ||
                        url.startsWith('/dashboard/master-data/identitas/email') ||
                        url.startsWith('/dashboard/master-data/identitas/config') ||
                        url.startsWith('/dashboard/master-data/identitas/wa-gateway'),
                    subItems: [
                        {
                            name: 'Sistem',
                            isActive: url.startsWith('/dashboard/master-data/identitas/sistem'),
                            href: route('master-data.identitas.sistem'),
                        },
                        {
                            name: 'Email',
                            isActive: url.startsWith('/dashboard/master-data/identitas/email'),
                            href: route('master-data.identitas.email'),
                        },
                        {
                            name: 'Google Captcha',
                            isActive: url.startsWith('/dashboard/master-data/identitas/google-captcha'),
                            href: route('master-data.identitas.google-captcha'),
                        },
                        {
                            name: 'Wa Gateway',
                            isActive: url.startsWith('/dashboard/master-data/identitas/wa-gateway'),
                            href: route('master-data.identitas.wa-gateway'),
                        },
                        {
                            name: 'Config',
                            isActive: url.startsWith('/dashboard/master-data/identitas/config'),
                            href: route('master-data.identitas.config'),
                        },
                    ],
                },
                {
                    name: 'Rekening',
                    isActive: url.startsWith('/dashboard/master-data/rekening'),
                    href: route('master-data.rekening.index'),
                },
                {
                    name: 'Fakultas',
                    isActive: url.startsWith('/dashboard/master-data/fakultas'),
                    href: route('master-data.fakultas.index'),
                },
                {
                    name: 'Kelompok',
                    isActive: url.startsWith('/dashboard/master-data/kelompok'),
                    href: route('master-data.kelompok.index'),
                },
                {
                    name: 'Program',
                    isActive: url.startsWith('/dashboard/master-data/program'),
                    href: route('master-data.program.index'),
                },
                {
                    name: 'Kampus',
                    isActive: url.startsWith('/dashboard/master-data/kampus'),
                    href: route('master-data.kampus.index'),
                },
                {
                    name: 'Ruang',
                    isActive: url.startsWith('/dashboard/master-data/ruang'),
                    href: route('master-data.ruang.index'),
                },
                {
                    name: 'Golongan',
                    isActive: url.startsWith('/dashboard/master-data/golongan'),
                    href: route('master-data.golongan.index'),
                },
                {
                    name: 'Biaya & Potongan',
                    isActive: url.startsWith('/dashboard/master-data/biaya-potongan'),
                    href: route('master-data.biaya-potongan.komposisi.index'),
                    subItems: [
                        {
                            name: 'Komposisi',
                            isActive: url.startsWith('/dashboard/master-data/biaya-potongan/komposisi'),
                            href: route('master-data.biaya-potongan.komposisi.index'),
                        },
                        {
                            name: 'Biaya & Potongan',
                            isActive: url.startsWith('/dashboard/master-data/biaya-potongan/biaya'),
                            href: route('master-data.biaya-potongan.biaya.index'),
                        },
                        {
                            name: 'Biaya & Potongan Mahasiswa',
                            isActive: url.startsWith('/dashboard/master-data/biaya-potongan/mahasiswa'),
                            href: route('master-data.biaya-potongan.mahasiswa.index'),
                        },
                        {
                            name: 'Setup Beasiswa',
                            isActive: url.startsWith('/dashboard/master-data/biaya-potongan/beasiswa'),
                            href: route('master-data.biaya-potongan.beasiswa.index'),
                        },
                    ],
                },
                {
                    name: 'Mata Kuliah',
                    isActive: url.startsWith('/dashboard/master-data/matakuliah'),

                    subItems: [
                        {
                            name: 'Kurikulum',
                            isActive: url.startsWith('/dashboard/master-data/matakuliah/kurikulum'),
                            href: route('master-data.matakuliah.kurikulum.index'),
                        },
                        {
                            name: 'Konsentrasi',
                            isActive: url.startsWith('/dashboard/master-data/matakuliah/konsentrasi'),
                            href: route('master-data.matakuliah.konsentrasi.index'),
                        },
                        {
                            name: 'Jenis Mata Kuliah',
                            isActive: url.startsWith('/dashboard/master-data/matakuliah/jenis-mk'),
                            href: route('master-data.matakuliah.jenis-mk.index'),
                        },
                        {
                            name: 'Pilihan Wajib',
                            isActive: url.startsWith('/dashboard/master-data/matakuliah/pilihan-wajib'),
                            href: route('master-data.matakuliah.pilihan-wajib.index'),
                        },
                        {
                            name: 'Jenis Kurikulum',
                            isActive: url.startsWith('/dashboard/master-data/matakuliah/jenis-kurikulum'),
                            href: route('master-data.matakuliah.jenis-kurikulum.index'),
                        },
                        {
                            name: 'Master Mk',
                            isActive: url.startsWith('/dashboard/master-data/matakuliah/master-mk'),
                            href: route('master-data.matakuliah.master-mk.index'),
                        },
                    ],
                },
                {
                    name: 'Referensi',
                    isActive:
                        url.startsWith('/dashboard/master-data/referensi/unit-organisasi') ||
                        url.startsWith('/dashboard/master-data/referensi/jenjang') ||
                        url.startsWith('/dashboard/master-data/referensi/jenis-pegawai') ||
                        url.startsWith('/dashboard/master-data/referensi/posisi-pegawai') ||
                        url.startsWith('/dashboard/master-data/referensi/status-pegawai') ||
                        url.startsWith('/dashboard/master-data/referensi/agama') ||
                        url.startsWith('/dashboard/master-data/referensi/payment-gateway') ||
                        url.startsWith('/dashboard/master-data/referensi/pendidikan-terakhir') ||
                        url.startsWith('/dashboard/master-data/referensi/biaya-studi') ||
                        url.startsWith('/dashboard/master-data/referensi/jenis-sekolah'),


                    subItems: [
                        {
                            name: 'Jenjang',
                            isActive: url.startsWith('/dashboard/master-data/referensi/jenjang'),
                            href: route('master-data.referensi.jenjang.index'),
                        },
                        {
                            name: 'Unit Organisasi',
                            isActive: url.startsWith('/dashboard/master-data/referensi/unit-organisasi'),
                            href: route('master-data.referensi.unit-organisasi.index'),
                        },
                        {
                            name: 'Jenis Pegawai',
                            isActive: url.startsWith('/dashboard/master-data/referensi/jenis-pegawai'),
                            href: route('master-data.referensi.jenis-pegawai.index'),
                        },
                        {
                            name: 'Posisi Pegawai',
                            isActive: url.startsWith('/dashboard/master-data/referensi/posisi-pegawai'),
                            href: route('master-data.referensi.posisi-pegawai.index'),
                        },
                        {
                            name: 'Status Pegawai',
                            isActive: url.startsWith('/dashboard/master-data/referensi/status-pegawai'),
                            href: route('master-data.referensi.status-pegawai.index'),
                        },
                        {
                            name: 'Agama',
                            isActive: url.startsWith('/dashboard/master-data/referensi/agama'),
                            href: route('master-data.referensi.agama.index'),
                        },
                        {
                            name: 'Payment Gateway',
                            isActive: url.startsWith('/dashboard/master-data/referensi/payment-gateway'),
                            href: route('master-data.referensi.payment-gateway.index'),
                        },

                        {
                            name: 'Pendidikan Terakhir',
                            isActive: url.startsWith('/dashboard/master-data/referensi/pendidikan-terakhir'),
                            href: route('master-data.referensi.pendidikan-terakhir.index')
                        },
                        {
                            name: 'Biaya Studi',
                            isActive: url.startsWith('/dashboard/master-data/referensi/biaya-studi'),
                            href: route('master-data.referensi.biaya-studi.index')
                        },
                        {
                            name: 'Jenis Sekolah',
                            isActive: url.startsWith('/dashboard/master-data/referensi/jenis-sekolah'),
                            href: route('master-data.referensi.jenis-sekolah.index')
                        },
                    ]

                },
            ],
        },
    ];

    const user_role = props.auth as {
        userRole: Array<{ id: number; name: string; guard_name: string }>;
    };

    // Tambahkan daftar role (contoh statis, bisa diganti dari props jika dinamis)
    const roles = user_role.userRole.map((role) => ({
        value: role.name, // atau role.id jika perlu id
        label: role.name, // atau bisa format lain jika mau tampilkan lebih detail
    }));
    const role_current = props.auth.roles[0]?.name; // ambil yang aktif

    const defaultRole = roles.find((r) => r.value === role_current)?.value || (roles[0]?.value ?? '');

    const [selectedRole, setSelectedRole] = React.useState(defaultRole);

    // Fungsi ganti bahasa tanpa reload
    const handleChangeLang = (lang: string) => {
        if (lang !== currentLocale) {
            const url = new URL(window.location.href);
            url.searchParams.set('lang', lang);
            window.location.href = url.pathname + url.search;
        }
    };

    const handleChangeRole = async (role: string) => {
        setSelectedRole(role);
        router.post('/dashboard/authorization/change-role', { role }, {
            onSuccess: () => {
                toast.success("Role Change " + role)
                // showSwal({
                //     title: "Success!",
                //     text: "Role Change "+ role,
                //     icon: "success",
                //     showConfirmButton: false,
                //     timer: 3000,
                // });
            },
            onError: () => {
                showSwal({
                    title: "info!",
                    text: "Error ",
                    icon: "info",
                    showConfirmButton: false,
                    timer: 1500,
                });
            },
        });

    };

    return (
        <div className="flex w-full items-center justify-between gap-2 px-4">
            <div className="flex items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4" />
                <Breadcrumb>
                    <BreadcrumbList>
                        {BreadcrumbItems.map((item, index) => {
                            // Jika item tidak punya subItems, render jika isActive
                            if (!item.subItems && item.isActive) {
                                return (
                                    <BreadcrumbItem key={index}>
                                        <BreadcrumbLink asChild>
                                            <Link href={item.href}>{item.name}</Link>
                                        </BreadcrumbLink>
                                    </BreadcrumbItem>
                                );
                            }
                            // Jika item punya subItems, render jika ada subItem yang aktif
                            if (item.isActive && item.subItems && item.subItems.find((subItem) => subItem.isActive)) {
                                return (
                                    <React.Fragment key={index}>
                                        <BreadcrumbItem>
                                            <BreadcrumbLink asChild>
                                                <Link href="#">{item.name}</Link>
                                            </BreadcrumbLink>
                                        </BreadcrumbItem>
                                        <BreadcrumbSeparator />
                                        {item.subItems
                                            .filter((subItem) => subItem.isActive)
                                            .map((subItem, subIndex) => (
                                                <React.Fragment key={subIndex}>
                                                    <BreadcrumbItem>
                                                        <BreadcrumbLink asChild>
                                                            <Link href={subItem.href || ''}>{subItem.name}</Link>
                                                        </BreadcrumbLink>
                                                    </BreadcrumbItem>
                                                    {/* Loop subItems di dalam subItem jika ada */}
                                                    {subItem.subItems && subItem.subItems.find((child) => child.isActive) && (
                                                        <>
                                                            <BreadcrumbSeparator />
                                                            {subItem.subItems
                                                                .filter((child) => child.isActive)
                                                                .map((child, childIndex) => (
                                                                    <BreadcrumbItem key={childIndex}>
                                                                        <BreadcrumbLink asChild>
                                                                            <Link href={child.href}>{child.name}</Link>
                                                                        </BreadcrumbLink>
                                                                    </BreadcrumbItem>
                                                                ))}
                                                        </>
                                                    )}
                                                </React.Fragment>
                                            ))}
                                    </React.Fragment>
                                );
                            }
                            return null;
                        })}
                    </BreadcrumbList>
                </Breadcrumb>
            </div>
            <div className="flex items-center gap-2">
                <Select value={currentLocale} onValueChange={handleChangeLang}>
                    <SelectTrigger className="w-20 focus:ring-0">
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="id">
                            <span className="inline-flex items-center gap-2">
                                <span role="img" aria-label="Indonesia">
                                    🇮🇩
                                </span>{' '}
                                ID
                            </span>
                        </SelectItem>
                        <SelectItem value="en">
                            <span className="inline-flex items-center gap-2">
                                <span role="img" aria-label="English">
                                    🇬🇧
                                </span>{' '}
                                EN
                            </span>
                        </SelectItem>
                        <SelectItem value="tl">
                            <span className="inline-flex items-center gap-2">
                                <span role="img" aria-label="Timor Leste">
                                    🇹🇱
                                </span>{' '}
                                TL
                            </span>
                        </SelectItem>
                    </SelectContent>
                </Select>

                <Select value={selectedRole} onValueChange={handleChangeRole}>
                    <SelectTrigger className="w-32 focus:ring-0">
                        <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent>
                        {roles.map((role) => (
                            <SelectItem key={role.value} value={role.value}>
                                {role.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
