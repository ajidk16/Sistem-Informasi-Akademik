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
import { Activity, ActivityLink, PageProps } from "@/types/index";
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
    activity: {
        data: Activity[];
        links: ActivityLink[];
        current_page: number,
        per_page: number,
    };
    perPage: number,
    currentPage: number
}

export default function Index() {
    const { activity, perPage, currentPage } = usePage<IndexProps>().props;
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


    // Mapping data paginasi agar sesuai PaginationData
    const paginationData = mapPaginationData(activity);

    return (
        <>
            <Head title={"Log Activity"} />
            <div className="w-full">

                <div className="p-4">
                    <Card>
                    <CardContent>
                        <div className="mb-5">
                        <TableFilter
                            withFilterPage
                            perPage={perPage}
                            currentPage={currentPage}
                            url={route('authorization.activity-log')}
                            placeholder={"Log aktivitas pengguna"}
                        />
                    </div>
                    <TableCard>
                        <Table
                            title={'Log Aktivitas'}
                            subtitle={'Riwayat aktivitas pengguna'}
                            icon={<UserCheck className="size-6 text-gray-700" />}
                        >
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[10px] text-center">{t('table.no')}</TableHead>
                                    <TableHead>Log Name</TableHead>
                                    <TableHead>Deskripsi</TableHead>
                                    <TableHead>Before</TableHead>
                                    <TableHead>After</TableHead>
                                    <TableHead>Waktu</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {activity.data.length === 0 ? (
                                    <TableEmpty colSpan={8} message="Belum ada aktivitas." />
                                ) : (
                                    activity.data.map((log, idx) => {
                                        let before = '';
                                        let after = '';
                                        try {
                                            const props = typeof log.properties === 'string' ? JSON.parse(log.properties) : log.properties;
                                            before = props?.before ? JSON.stringify(props.before, null, 2) : '-';
                                            after = props?.after ? JSON.stringify(props.after, null, 2) : '-';
                                        } catch {
                                            before = '-';
                                            after = '-';
                                        }
                                        return (
                                            <TableRow key={log.id}>
                                                <TableCell className="text-center">{idx + 1 + (activity.current_page - 1) * activity.per_page}</TableCell>
                                                <TableCell>{log.log_name}</TableCell>
                                                <TableCell>{log.description}</TableCell>


                                                <TableCell>
                                                    <pre className="text-xs whitespace-pre-wrap max-w-[200px] overflow-x-auto">{before}</pre>
                                                </TableCell>
                                                <TableCell>
                                                    <pre className="text-xs whitespace-pre-wrap max-w-[200px] overflow-x-auto">{after}</pre>
                                                </TableCell>
                                                <TableCell>
                                                    {log.created_at ? new Date(log.created_at).toLocaleString() : '-'}
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })
                                )}
                            </TableBody>
                        </Table>
                    </TableCard>

                    <PagePagination data={paginationData}/>
                    </CardContent>
                    </Card>
                </div>
            </div>
        </>
    )
}

Index.layout = (page : React.ReactNode) => <AppLayout children={page} />
