import React from 'react'
import  AppLayout  from '@/layouts/app-layout'
import { Header } from '@/components/header'
import { TableFilter, TableCard, Table, TableHead, TableHeader, TableRow, TableBody, TableCell, TableEmpty } from '@/components/ui/table'
import { PageProps } from '@/types/index'
import { Button } from '@/components/ui/button'
import { ModalDelete } from '@/components/modal-delete'
import { Head, useForm, usePage, Link } from '@inertiajs/react'
import { PlusCircle } from 'lucide-react'
import { usePermissionsMap } from '@/utils/has-permissions'
import { ActionButton } from '@/components/action-button'
import PagePagination from '@/components/page-pagination'
import { Role, RoleLink } from '@/types/master-data/roles'
import { mapPaginationData } from '@/utils/pagination-map';
import { useTranslation } from 'react-i18next';

interface IndexProps extends PageProps {
    roles : {
        data: Role[],
        links: RoleLink[],
        current_page: number,
        per_page: number,
    }
    perPage: number,
    currentPage: number
}

export default function Index() {

    const { roles, currentPage, perPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();

    const [deleteModal, setDeleteModal] = React.useState(false);

    const { data, setData } = useForm({
        id: 0,
    })

    const handleModalDelete = (role: Role) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: role.id,
        }))
         document.body.style.pointerEvents = '';

    }

    const paginationData = mapPaginationData(roles);


    // Permissions
    const permissions = usePermissionsMap([
        'authorization.roles.create',
        'authorization.roles.update',
        'authorization.roles.delete',
    ]);

    return (
        <>
            <Head title={t('roles.title')}/>
            <Header title={t('roles.title')} subtitle={t('roles.subtitle')}>
               {permissions['authorization.roles.create'] &&
                    <Button asChild variant='outline'>
                        <Link href={route('authorization.roles.create')}>
                            <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('roles.add_role')}</span>
                        </Link>
                    </Button>
                }
            </Header>
            <div className='p-6'>
                <div className="mb-5">
                    <TableFilter
                        withFilterPage={true}
                        currentPage={currentPage}
                        perPage={perPage}
                        url={route('authorization.roles.index')}
                        placeholder={t('roles.search_placeholder')}
                    />
                </div>
                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className='w-[10px] text-center'>{t('table.no')}</TableHead>
                                <TableHead>{t('roles.nama_hak_akses')}</TableHead>
                                {/*<TableHead>{t('roles.hak_akses')}</TableHead>*/}
                                <TableHead className='w-[10px] text-center'>{t('table.action')}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {roles.data.length === 0 ? (
                                <TableEmpty colSpan={4} message={t('roles.data_akses_group')}/>
                            ) : (
                                roles.data.map((role, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="text-center">
                                            {++index + (roles.current_page - 1) * roles.per_page}
                                        </TableCell>
                                        <TableCell>{role.name}</TableCell>
                                        {/*<TableCell>*/}
                                        {/*    {role.name == 'SUPERADMIN' ?*/}
                                        {/*        <Badge variant='destructive'>{t('roles.semua_hak_akses')}</Badge>*/}
                                        {/*        :*/}
                                        {/*        <div className="flex flex-wrap gap-1">*/}
                                        {/*            {role.permissions.map((permission, i) => (*/}
                                        {/*                <Badge variant='destructive' key={i}>{permission.name}</Badge>*/}
                                        {/*            ))}*/}
                                        {/*        </div>*/}
                                        {/*    }*/}
                                        {/*</TableCell>*/}
                                        <TableCell>
                                            <div className='flex items-center justify-center'>
                                                {(permissions['authorization.roles.update'] || permissions['authorization.roles.delete']) &&
                                                    <ActionButton
                                                        permissionPrefix='authorization.roles'
                                                        actionEditHref={route('authorization.roles.edit', role.id)}
                                                        actionDelete={() => handleModalDelete(role)}
                                                    />
                                                }
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
                <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('authorization.roles.destroy', data.id)}/>
                <PagePagination data={paginationData}/>
            </div>
        </>
    )
}

Index.layout = (page : React.ReactNode) => <AppLayout children={page}/>
