import DynamicTabs from './index';

// Demo data
const demoTabs = [
    {
        id: 'overview',
        label: 'Ringkasan',
        content: (
            <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Ringkasan Dashboard</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
                        <h4 className="font-medium text-blue-900 dark:text-blue-300">Total Mahasiswa</h4>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">1,234</p>
                    </div>
                    <div className="rounded-lg bg-green-50 p-4 dark:bg-green-900/20">
                        <h4 className="font-medium text-green-900 dark:text-green-300">Mata Kuliah Aktif</h4>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">56</p>
                    </div>
                    <div className="rounded-lg bg-purple-50 p-4 dark:bg-purple-900/20">
                        <h4 className="font-medium text-purple-900 dark:text-purple-300">Dosen</h4>
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">89</p>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'students',
        label: 'Mahasiswa',
        content: (
            <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Data Mahasiswa</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-900">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                                    NIM
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                                    Nama
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase dark:text-gray-400">
                                    Program Studi
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-800">
                            <tr>
                                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900 dark:text-white">2021001</td>
                                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900 dark:text-white">Ahmad Rizki</td>
                                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">Teknik Informatika</td>
                            </tr>
                            <tr>
                                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900 dark:text-white">2021002</td>
                                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900 dark:text-white">Sari Indah</td>
                                <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">Sistem Informasi</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        ),
    },
    {
        id: 'courses',
        label: 'Mata Kuliah',
        content: (
            <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Daftar Mata Kuliah</h3>
                <div className="space-y-4">
                    <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">Pemrograman Web</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">TIF-301 • 3 SKS • Semester 5</p>
                            </div>
                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900/20 dark:text-green-400">
                                Aktif
                            </span>
                        </div>
                    </div>
                    <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">Basis Data</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">TIF-202 • 3 SKS • Semester 4</p>
                            </div>
                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900/20 dark:text-green-400">
                                Aktif
                            </span>
                        </div>
                    </div>
                    <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">Algoritma dan Struktur Data</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">TIF-103 • 4 SKS • Semester 3</p>
                            </div>
                            <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
                                Pending
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: 'settings',
        label: 'Pengaturan',
        content: (
            <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Pengaturan Sistem</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-medium text-gray-900 dark:text-white">Notifikasi Email</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Terima notifikasi melalui email</p>
                        </div>
                        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Aktif</button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-medium text-gray-900 dark:text-white">Mode Gelap</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Gunakan tema gelap untuk tampilan</p>
                        </div>
                        <button className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500">
                            Nonaktif
                        </button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <h4 className="font-medium text-gray-900 dark:text-white">Backup Otomatis</h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Backup data secara otomatis setiap hari</p>
                        </div>
                        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Aktif</button>
                    </div>
                </div>
            </div>
        ),
    },
];

export default function DynamicTabsDemo() {
    return (
        <div className="min-h-screen bg-gray-50 p-8 dark:bg-gray-900">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Demo Dynamic Tabs</h1>
                    <p className="mt-2 text-gray-600 dark:text-gray-400">Contoh penggunaan komponen Dynamic Tabs dengan berbagai konten</p>
                </div>

                <DynamicTabs tabs={demoTabs} defaultTab="overview" className="mx-0 my-0 space-y-6" />
            </div>
        </div>
    );
}
