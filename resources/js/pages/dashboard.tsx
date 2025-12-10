import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import i18n from '@/i18n';
import AppLayout from '@/layouts/app-layout';
import { titleCase } from '@/utils';
import { Head, router, usePage } from '@inertiajs/react';
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    RadialBar,
    RadialBarChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { showSwal } from "@/utils/swal";
import { toast } from 'sonner';


export default function Dashboard() {
    const { t } = useTranslation();
    // Gunakan destructuring tanpa any, dan fallback jika props tidak ada
    const pageProps = usePage().props as { auth?: { user?: { name?: string } }; locale?: string };
    const userName = pageProps.auth?.user?.name || 'User';
    const locale = pageProps.locale || 'id';
    const [date, setDate] = React.useState(new Date());

    React.useEffect(() => {
        if (locale && i18n.language !== locale) {
            i18n.changeLanguage(locale);
        }
        // const timer = setInterval(() => setDate(new Date()), 1000);




        // return () => clearInterval(timer);
    }, [locale]);



    const days = [
        t('days.sunday'),
        t('days.monday'),
        t('days.tuesday'),
        t('days.wednesday'),
        t('days.thursday'),
        t('days.friday'),
        t('days.saturday'),
    ];
    const months = [
        t('months.january'),
        t('months.february'),
        t('months.march'),
        t('months.april'),
        t('months.may'),
        t('months.june'),
        t('months.july'),
        t('months.august'),
        t('months.september'),
        t('months.october'),
        t('months.november'),
        t('months.december'),
    ];
    const hari = days[date.getDay()];
    const tanggal = `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
    const jam = date.toLocaleTimeString('id-ID', { hour12: false });

    // card
    const monthlyData = [
        { name: 'Jan', Users: 50, Backups: 10 },
        { name: 'Feb', Users: 120, Backups: 25 },
        { name: 'Mar', Users: 80, Backups: 15 },
        { name: 'Apr', Users: 150, Backups: 30 },
        { name: 'May', Users: 90, Backups: 20 },
        { name: 'Jun', Users: 170, Backups: 35 },
    ];

    const pieData = [
        { name: 'Admin', value: 20, color: '#fbbf24' },
        { name: 'User', value: 80, color: '#a78bfa' },
    ];

    const areaData = [
        { month: 'Jan', users: 400, backups: 100 },
        { month: 'Feb', users: 300, backups: 150 },
        { month: 'Mar', users: 500, backups: 200 },
        { month: 'Apr', users: 700, backups: 250 },
    ];

    const radialData = [
        { name: 'A', value: 100, fill: '#8884d8' },
        { name: 'B', value: 80, fill: '#83a6ed' },
        { name: 'C', value: 50, fill: '#8dd1e1' },
    ];

    window.Echo.channel('read-rfid-channel')
        .listen('.ReadRfidEvent', (e: any) => {        // <-- pakai DOT di depan
            showSwal({
                title: "Info Kartu " + e.card_id,
                text: e.message,
                icon: e.status,
                // showConfirmButton: true,

            });

            // toast.success('Info Kartu ' + e.uuid);
            // setData('name',e.uuid);
        });

    return (
        <>
            <Head title={t('sidebar.dashboard')} />
            <div className="p-6">
                <Card>
                    <CardContent className="">
                        <h1 className="mb-4 text-2xl font-bold">
                            {t('common.welcome')}, {titleCase(userName)}!
                        </h1>
                        <p className="mb-2 text-lg">
                          {hari}, {tanggal}
                        </p>
                        <p className="text-lg"> {jam}</p>
                        {/* <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                        <strong>Menggunakan Global Utility:</strong><br/>
                        Tanggal dengan utility: {formatDateTimeIndonesian(date)}
                    </p>
                </div> */}
                    </CardContent>
                </Card>
            </div>
            <div className="flex flex-col gap-6 p-4">
                {/* Summary Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Card className="bg-gradient-to-r from-sky-500 to-blue-400 text-white shadow-lg">
                        <CardContent className="flex flex-col items-center py-6">
                            <div className="mb-1 text-3xl font-bold">23</div>
                            <div className="text-base font-semibold">Total Data Dosen</div>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-r from-blue-500 to-indigo-400 text-white shadow-lg">
                        <CardContent className="flex flex-col items-center py-6">
                            <div className="mb-1 text-3xl font-bold">0 | 0</div>
                            <div className="text-base font-semibold">Penelitian | Pengabdian</div>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg">
                        <CardContent className="flex flex-col items-center py-6">
                            <div className="mb-1 text-3xl font-bold">0</div>
                            <div className="text-base font-semibold">MK OnGoing</div>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Bar Chart */}
                    <Card className="overflow-hidden rounded-lg bg-white shadow-md dark:bg-gray-800">
                        <CardHeader className="px-4 py-3">
                            <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">Monthly Activity</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <XAxis dataKey="name" stroke="#6b7280" />
                                    <YAxis stroke="#6b7280" />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="Users" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="Backups" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Line Chart */}
                    <Card className="overflow-hidden rounded-lg bg-white shadow-md dark:bg-gray-800">
                        <CardHeader className="px-4 py-3">
                            <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">Monthly Trends</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <XAxis dataKey="name" stroke="#6b7280" />
                                    <YAxis stroke="#6b7280" />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="Users" stroke="#22c55e" strokeWidth={2} />
                                    <Line type="monotone" dataKey="Backups" stroke="#f43f5e" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Pie Chart */}
                    <Card className="overflow-hidden rounded-lg bg-white shadow-md dark:bg-gray-800">
                        <CardHeader className="px-4 py-3">
                            <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">User Roles</CardTitle>
                        </CardHeader>
                        <CardContent className="flex h-[300px] items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Area Chart */}
                    <Card className="overflow-hidden rounded-lg bg-white shadow-md dark:bg-gray-800">
                        <CardHeader className="px-4 py-3">
                            <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">Resource Usage</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <XAxis dataKey="month" stroke="#6b7280" />
                                    <YAxis stroke="#6b7280" />
                                    <Tooltip />
                                    <Area type="monotone" dataKey="users" stroke="#8884d8" fill="#c6dae7" />
                                    <Area type="monotone" dataKey="backups" stroke="#82ca9d" fill="#b7e4c7" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    {/* Radial Bar Chart */}
                    <Card className="overflow-hidden rounded-lg bg-white shadow-md md:col-span-2 dark:bg-gray-800">
                        <CardHeader className="px-4 py-3">
                            <CardTitle className="text-lg font-semibold text-gray-800 dark:text-white">Performance Metrics</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadialBarChart innerRadius="30%" outerRadius="80%" data={radialData} startAngle={180} endAngle={0}>
                                    <RadialBar dataKey="value" cornerRadius={10} label={{ fill: '#fff', position: 'insideStart' }} />
                                    <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" align="center" />
                                    <Tooltip />
                                </RadialBarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => <AppLayout children={page} />;
