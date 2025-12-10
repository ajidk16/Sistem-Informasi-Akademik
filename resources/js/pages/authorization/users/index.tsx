import React from "react";
import {
    TableCard,
    Table,
    TableBody,
    TableCell,
    TableFilter,
    TableHead,
    TableHeader,
    TableRow,
    TableEmpty,
} from "@/components/ui/table";
import { Card, CardContent } from '@/components/ui/card'

import AppLayout  from "@/layouts/app-layout";
import { PageProps } from "@/types/index";
import { Head, Link, useForm, usePage} from "@inertiajs/react";
import { PlusCircle, UserCheck} from "lucide-react";
import { ModalDelete } from "@/components/modal-delete"
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/header";
import { User, UserLink } from "@/types/master-data";
import { usePermissionsMap } from "@/utils/has-permissions";
import PagePagination from "@/components/page-pagination";
import { mapPaginationData } from '@/utils/pagination-map';
import { useTranslation } from 'react-i18next';

interface IndexProps extends PageProps {
    users: {
        data: User[];
        links: UserLink[];
        current_page: number,
        per_page: number,
    };
    perPage: number,
    currentPage: number
}

export default function Index() {
    const { users, perPage, currentPage } = usePage<IndexProps>().props;
    const { t } = useTranslation();
    const [deleteModal, setDeleteModal] = React.useState(false);
    const { data, setData} = useForm({
        id: 0,
    })

    const handleModalDelete = (user: User) => {
        setDeleteModal(true);
        setData(prevData => ({
            ...prevData,
            id: user.id,
        }))
        document.body.style.pointerEvents = '';
    }

    // Permissions
    const permissions = usePermissionsMap([
        'authorization.users.create',
        'authorization.users.update',
        'users.delete',
        'authorization.users.show',
    ]);

    // Mapping data paginasi agar sesuai PaginationData
    const paginationData = mapPaginationData(users);

    return (
        <>
            <Head title={t('users.title')} />
            <div className="w-full">
                <Header title={t('users.title')} subtitle={t('users.subtitle')}>
                    {permissions['authorization.users.create'] &&
                        <Button asChild variant='outline'>
                            <Link href={route('authorization.users.create')}>
                                <PlusCircle className="size-4"/> <span className="hidden sm:inline-flex">{t('users.add_user')}</span>
                            </Link>
                        </Button>
                    }
                </Header>
                <div className="p-4">
                    <Card>
                    <CardContent>
                        <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            perPage={perPage}
                            currentPage={currentPage}
                            url={route('authorization.users.index')}
                            placeholder={t('users.search_placeholder')}
                        />
                    </div>
                    <TableCard>
                        <Table title={t('users.table_title')} subtitle={t('users.table_subtitle')} icon={<UserCheck className="size-6 text-gray-700"/>}>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[10px] text-center">{t('table.no')}</TableHead>
                                    <TableHead>{t('form.nama')}</TableHead>
                                    <TableHead>{t('users.username')}</TableHead>
                                    <TableHead>{t('form.email')}</TableHead>
                                    <TableHead>{t('form.status')}</TableHead>
                                    <TableHead>{t('users.akses_group')}</TableHead>
                                    <TableHead className="w-[10px]">{t('table.action')}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.data.length === 0 ? (
                                    <TableEmpty colSpan={6} message={t('users.data_pengguna')}/>
                                ) : (
                                    users.data.map((user, index) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="text-center">{++index + (users.current_page - 1) * users.per_page}</TableCell>
                                            <TableCell>{user.name}</TableCell>
                                            <TableCell>{user.username}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell> <span className={`px-2 py-1 rounded-full text-xs ${user.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {user.status === 1 ? t('users.aktif') : t('users.non_aktif')}
                                                </span></TableCell>
                                            <TableCell>
                                                <div className="flex flex-wrap gap-2">
                                                {user.roles.slice(0, 3).map((role, i) => (
                                                    <Badge variant="default" key={i}>
                                                        {role.name}
                                                    </Badge>
                                                ))}
                                                {user.roles.length > 4 && (
                                                    <Badge variant="default">
                                                        + {user.roles.length - 4} {t('users.lainnya')}
                                                    </Badge>
                                                )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="flex items-center justify-end gap-2">
                                                {(permissions['authorization.users.update'] || permissions['users.delete'] || permissions['authorization.users.show']) &&
                                                    <ActionButton
                                                        permissionPrefix="authorization.users"
                                                        withDetail
                                                        actionDelete={() => handleModalDelete(user)}
                                                        actionEditHref={route('authorization.users.edit', user.id)}
                                                        actionDetailHref={route('authorization.users.show', user.id)}
                                                    />
                                                }
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>
                    <ModalDelete open={deleteModal} onOpenChange={setDeleteModal} url={route('authorization.users.destroy', data.id)}/>
                    <PagePagination data={paginationData}/>
                    </CardContent>
                    </Card>
                </div>
            </div>
        </>
    )
}

Index.layout = (page : React.ReactNode) => <AppLayout children={page} />
