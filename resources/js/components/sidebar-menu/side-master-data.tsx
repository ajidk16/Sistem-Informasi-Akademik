import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import { ChevronDown, HomeIcon } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    // Exact match
    if (url === href) return true;

    // Check if URL starts with href followed by '/' or '?'
    if (url.startsWith(href + '/') || url.startsWith(href + '?')) return true;

    // Special case for identitas routes

    if (href.includes('/identitas/') && url.includes('/identitas/')) {
        const identitasBasePath = '/dashboard/master-data/identitas';
        if (href.startsWith(identitasBasePath) && url.startsWith(identitasBasePath)) {
            return true;
        }
    }
    if (href.includes('/biaya-potongan/') && url.includes('/biaya-potongan/')) {
        const biayaPotonganBasePath = '/dashboard/master-data/biaya-potongan';
        if (href.startsWith(biayaPotonganBasePath) && url.startsWith(biayaPotonganBasePath)) {
            return true;
        }
    }

    if (href.includes('/matakuliah/') && url.includes('/matakuliah/')) {
        const biayaPotonganBasePath = '/dashboard/master-data/matakuliah';
        if (href.startsWith(biayaPotonganBasePath) && url.startsWith(biayaPotonganBasePath)) {
            return true;
        }
    }

    //

    return false;
}

type sideMasterDataProps = {
    url: string;
};

export function SideMasterData({ url, openRole, setOpenRole }: sideMasterDataProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    const [openReferensi, setOpenReferensi] = useState(false);

    // Array konfigurasi menu master data
    const masterDataMenus = [
        {
            key: 'arsip',
            label: t('sidebar.master_data.jenis_arsip'),
            path: '/dashboard/master-data/jenis-arsip',
            permission: 'master-data.jenis-arsip.index',
        },
        {
            key: 'ip',
            label: t('sidebar.master_data.ip_address'),
            path: '/dashboard/master-data/ip-address',
            permission: 'master-data.ip-address.index',
        },
        {
            key: 'identitas_univ',
            label: t('sidebar.master_data.identitas_universitas.label'),
            path: '/dashboard/master-data/identitas/universitas',
            permission: 'master-data.identitas.index',
        },
        {
            key: 'rekening',
            label: t('sidebar.master_data.rekening'),
            path: '/dashboard/master-data/rekening',
            permission: 'master-data.rekening.index',
        },
        {
            key: 'fakultas',
            label: t('sidebar.master_data.fakultas'),
            path: '/dashboard/master-data/fakultas',
            permission: 'master-data.fakultas.index',
        },
        {
            key: 'kelompok',
            label: t('sidebar.master_data.kelompok'),
            path: '/dashboard/master-data/kelompok',
            permission: 'master-data.kelompok.index',
        },
        { key: 'program', label: t('sidebar.master_data.program'), path: '/dashboard/master-data/program', permission: 'master-data.program.index' },
        { key: 'kampus', label: t('sidebar.master_data.kampus'), path: '/dashboard/master-data/kampus', permission: 'master-data.kampus.index' },
        { key: 'ruang', label: t('sidebar.master_data.ruang'), path: '/dashboard/master-data/ruang', permission: 'master-data.ruang.index' },
        {
            key: 'golongan',
            label: t('sidebar.master_data.golongan'),
            path: '/dashboard/master-data/golongan',
            permission: 'master-data.golongan.index',
        },
        {
            key: 'mahasiswa',
            label: t('sidebar.master_data.mahasiswa', 'Mahasiswa'),
            path: '/dashboard/master-data/mahasiswa',
            permission: 'master-data.mahasiswa.index',
        },
        {
            key: 'biaya-potongan',
            label: t('sidebar.master_data.biaya_potongan.label'),
            path: '/dashboard/master-data/biaya-potongan/komposisi',
            permission: 'master-data.biaya.komposisi.index',
        },
        {
            key: 'mata-kuliah',
            label: t('sidebar.master_data.mata_kuliah.label'),
            path: '/dashboard/master-data/matakuliah/kurikulum',
            permission: 'master-data.matakuliah.kurikulum.index',
        },
    ];

    // Contoh menu bertingkat 3: Master Data -> Referensi -> Negara
    const referensiMenus = React.useMemo(
        () => [
            {
                key: 'jenjang',
                label: t('sidebar.master_data.referensi.jenjang'),
                path: '/dashboard/master-data/referensi/jenjang',
                permission: 'master-data.referensi.jenjang.index',
            },
            {
                key: 'Unit Organisasi',
                label: t('sidebar.master_data.referensi.unit_organisasi'),
                path: '/dashboard/master-data/referensi/unit-organisasi',
                permission: 'master-data.referensi.unit-organisasi.index',
            },
            {
                key: 'Jenis Pegawai',
                label: t('sidebar.master_data.referensi.jenis_pegawai'),
                path: '/dashboard/master-data/referensi/jenis-pegawai',
                permission: 'master-data.referensi.jenis-pegawai.index',
            },
            {
                key: 'Posisi Pegawai',
                label: t('sidebar.master_data.referensi.posisi_pegawai'),
                path: '/dashboard/master-data/referensi/posisi-pegawai',
                permission: 'master-data.referensi.posisi-pegawai.index',
            },
            {
                key: 'Status Pegawai',
                label: t('sidebar.master_data.referensi.status_pegawai'),
                path: '/dashboard/master-data/referensi/status-pegawai',
                permission: 'master-data.referensi.status-pegawai.index',
            },
            {
                key: 'Status Mahasiswa',
                label: t('sidebar.master_data.referensi.status_mahasiswa'),
                path: '/dashboard/master-data/referensi/status-mahasiswa',
                permission: 'master-data.referensi.status-mahasiswa.index',
            },
            {
                key: 'Agama',
                label: t('sidebar.master_data.referensi.agama'),
                path: '/dashboard/master-data/referensi/agama',
                permission: 'master-data.referensi.agama.index',
            },
            {
                key: 'Payment Gateway',
                label: t('sidebar.master_data.referensi.payment_gateway.title'),
                path: '/dashboard/master-data/referensi/payment-gateway',
                permission: 'master-data.referensi.payment-gateway.index',
            },
            {
                key: 'Pendidikan Terakhir',
                label: t('sidebar.master_data.referensi.pendidikan_terakhir.title', 'Pendidikan Terakhir'),
                path: '/dashboard/master-data/referensi/pendidikan-terakhir',
                permission: 'master-data.referensi.pendidikan-terakhir.index',
            },
            {
                key: 'Biaya Studi',
                label: t('sidebar.master_data.referensi.biaya_studi.title', 'Biaya Studi'),
                path: '/dashboard/master-data/referensi/biaya-studi',
                permission: 'master-data.referensi.biaya-studi.index',
            },
            {
                key: 'Jenis Sekolah',
                label: t('sidebar.master_data.referensi.jenis_sekolah.title', 'Jenis Sekolah'),
                path: '/dashboard/master-data/referensi/jenis-sekolah',
                permission: 'master-data.referensi.jenis-sekolah.index',
            },
            {
                key: 'Jurusan Sekolah',
                label: t('sidebar.master_data.referensi.jurusan_sekolah.title', 'Jurusan Sekolah'),
                path: '/dashboard/master-data/referensi/jurusan-sekolah',
                permission: 'master-data.referensi.jurusan-sekolah.index',
            },
            {
                key: 'Sekolah',
                label: t('sidebar.master_data.referensi.sekolah.title', 'Sekolah'),
                path: '/dashboard/master-data/referensi/sekolah',
                permission: 'master-data.referensi.sekolah.index',
            },
            {
                key: 'Saat',
                label: t('sidebar.master_data.referensi.saat.title', 'Saat'),
                path: '/dashboard/master-data/referensi/saat',
                permission: 'master-data.referensi.saat.index',
            },

            // Tambahkan menu lain jika perlu
        ],
        [t],
    );

    // Ambil semua permission dari menu utama dan referensi
    const masterPermissions = masterDataMenus.map((menu) => menu.permission);
    const referensiPermissionsArr = referensiMenus.map((menu) => menu.permission);
    const permissions = usePermissionsMap(masterPermissions);
    const referensiPermissions = usePermissionsMap(referensiPermissionsArr);

    // Cek jika ada minimal satu menu yang boleh diakses
    const hasAnyMasterDataPermission = masterDataMenus.some((menu) => permissions[menu.permission]);
    const hasAnyReferensiPermission = referensiMenus.some((menu) => referensiPermissions[menu.permission]);

    React.useEffect(() => {
        // Buka Referensi jika url cocok dengan salah satu referensiMenus
        const isReferensiActive = referensiMenus.some((menu) => url.startsWith(menu.path));
        setOpenReferensi(isReferensiActive);
    }, [url, referensiMenus]);

    if (!hasAnyMasterDataPermission) return null;

    return (
        <Collapsible
            open={openRole}
            onOpenChange={(v) => {
                setOpenRole(v);
            }}
            className="group/collapsible"
        >
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <HomeIcon className="mr-2" />
                        {t('sidebar.master_data.label')}
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    {/* Menu Master Data Lain */}
                    <SidebarMenuSub className="scrollbar-thin scrollbar-thumb-white/80 scrollbar-track-transparent max-h-[60vh] overflow-y-auto pr-1">
                        {masterDataMenus.map(
                            (menu) =>
                                permissions[menu.permission] && (
                                    <SidebarMenuSubItem
                                        key={menu.key}
                                        className={
                                            isActiveMenu(menu.path, url)
                                                ? 'rounded-md border-l-4 border-white bg-blue-300/30 font-bold text-white'
                                                : ''
                                        }
                                    >
                                        <SidebarMenuSubButton asChild>
                                            <Link href={menu.path}>{menu.label}</Link>
                                        </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                ),
                        )}
                        {/* Referensi Submenu */}
                        {hasAnyReferensiPermission && (
                            <SidebarMenuSubItem className="pl-2 font-semibold">
                                <Collapsible open={openReferensi} onOpenChange={setOpenReferensi}>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton>
                                            {t('sidebar.master_data.referensi.label')}
                                            <ChevronDown className={`ml-auto transition-transform ${openReferensi ? 'rotate-180' : ''}`} size={16} />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            {referensiMenus.map(
                                                (menu) =>
                                                    referensiPermissions[menu.permission] && (
                                                        <SidebarMenuSubItem
                                                            key={menu.key}
                                                            className={
                                                                isActiveMenu(menu.path, url)
                                                                    ? 'rounded-md border-l-4 border-white bg-blue-300/30 font-bold text-white'
                                                                    : ''
                                                            }
                                                        >
                                                            <SidebarMenuSubButton asChild>
                                                                <Link href={menu.path}>{menu.label}</Link>
                                                            </SidebarMenuSubButton>
                                                        </SidebarMenuSubItem>
                                                    ),
                                            )}
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </Collapsible>
                            </SidebarMenuSubItem>
                        )}
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    );
}
