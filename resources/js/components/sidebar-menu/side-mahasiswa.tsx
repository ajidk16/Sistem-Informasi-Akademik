import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { usePermissionsMap } from '@/utils/has-permissions';
import { Link } from '@inertiajs/react';
import { IconUsers } from '@tabler/icons-react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

function isActiveMenu(href: string, url: string) {
    return url === href || url.startsWith(href + '/') || url.startsWith(href + '?');
}

type sideDosenProps = {
    url: string;
};

export function SideMahasiswa({ url, openRole, setOpenRole }: sideDosenProps & { openRole: boolean; setOpenRole: (v: boolean) => void }) {
    const { t } = useTranslation();
    // Array konfigurasi menu role & permission
    const dosenMenus = [
        {
            key: 'Biodata',
            label: t('sidebar.mahasiswa.biodata', 'Biodata'),
            path: '/dashboard/mahasiswa/biodata',
            permission: 'mahasiswa.biodata.index',
        },
        {
            key: 'Ubah Password',
            label: t('sidebar.mahasiswa.ubah_password', 'Ubah Password Mahasiswa'),
            path: '/dashboard/mahasiswa/ubah-password',
            permission: 'mahasiswa.ubah_password.index',
        },
        // {
        //     key: 'Konfirmasi Pembayaran',
        //     label: t('sidebar.mahasiswa.konfirmasi_pembayaran', 'Konfirmasi Pembayaran'),
        //     path: '/dashboard/mahasiswa/konfirmasi-pembayaran',
        //     permission: 'mahasiswa.konfirmasi_pembayaran.index',
        // },
        {
            key: 'Pembayaran Online',
            label: t('sidebar.mahasiswa.pembayaran_online', 'Pembayaran Online'),
            path: '/dashboard/mahasiswa/pembayaran-online',
            permission: 'mahasiswa.pembayaran_online.index',
        },
        {
            key: 'Kartu Rencana Studi (KRS)',
            label: t('sidebar.mahasiswa.kartu_rencana_studi', 'Kartu Rencana Studi (KRS)'),
            path: '/dashboard/mahasiswa/kartu-rencana-studi',
            permission: 'mahasiswa.kartu_rencana_studi.index',
        },
        {
            key: 'Presensi Mahasiswa',
            label: t('sidebar.mahasiswa.presensi_mahasiswa', 'Presensi Mahasiswa'),
            path: '/dashboard/mahasiswa/presensi-mahasiswa',
            permission: 'mahasiswa.presensi_mahasiswa.index',
        },
        {
            key: 'Nilai Semester',
            label: t('sidebar.mahasiswa.nilai_semester', 'Nilai Semester'),
            path: '/dashboard/mahasiswa/nilai-semester',
            permission: 'mahasiswa.nilai_semester.index',
        },
        {
            key: 'Tugas Akhir',
            label: t('sidebar.mahasiswa.tugas_akhir', 'TA/Skripsi'),
            path: '/dashboard/mahasiswa/tugas-akhir',
            permission: 'mahasiswa.tugas_akhir.index',
        },
        // {
        //     key: 'Generate Bipot Mandiri',
        //     label: t('sidebar.mahasiswa.generate_bipot_mandiri', 'Generate Bipot Mandiri'),
        //     path: '/dashboard/mahasiswa/generate-bipot-mandiri',
        //     permission: 'mahasiswa.generate_bipot_mandiri.index',
        // },
    ];

    // Ambil semua permission dari menu
    const allPermissions = dosenMenus.map((menu) => menu.permission);
    const permissionValues = usePermissionsMap(allPermissions);
    // Cek jika ada minimal satu menu yang boleh diakses
    const hasAnyRolePermission = dosenMenus.some((menu) => permissionValues[menu.permission]);
    if (!hasAnyRolePermission) return null;

    return (
        <Collapsible open={openRole} onOpenChange={setOpenRole} className="group/collapsible">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <IconUsers className="mr-2" />
                        {t('sidebar.dosen.label', 'Mahasiswa')}
                        <ChevronDown className={`ml-auto transition-transform ${openRole ? 'rotate-180' : ''}`} size={18} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                    <SidebarMenuSub>
                        {dosenMenus.map(
                            (menu) =>
                                permissionValues[menu.permission] && (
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
            </SidebarMenuItem>
        </Collapsible>
    );
}
