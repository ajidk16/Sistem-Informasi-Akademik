import React from 'react';
import DynamicTabs from '@/components/shared/dynamic-tabs';
import TiptapEditorDemo from '@/components/ui/tiptap-editor-demo';
import TiptapEditor from '@/components/ui/tiptap-editor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DynamicTabsWithTiptapDemo() {
    const [basicContent, setBasicContent] = React.useState('<p>Tulis sesuatu di sini...</p>');
    const [letterContent, setLetterContent] = React.useState(`
        <h2>Surat Pemberitahuan</h2>
        <p style="text-align: right">Jakarta, [TANGGAL]</p>
        <br>
        <p>Kepada Yth.<br>
        [NAMA_PENERIMA]<br>
        [ALAMAT_PENERIMA]</p>
        <br>
        <p><strong>Perihal: [PERIHAL_SURAT]</strong></p>
        <br>
        <p>Dengan hormat,</p>
        <p>Melalui surat ini kami sampaikan bahwa [ISI_SURAT]</p>
        <br>
        <p>Demikian yang dapat kami sampaikan. Atas perhatiannya kami ucapkan terima kasih.</p>
        <br>
        <p style="text-align: right">
        Hormat kami,<br><br><br>
        [NAMA_PENANDATANGAN]<br>
        [JABATAN]
        </p>
    `);

    const tabsData = [
        {
            id: 'overview',
            label: 'Overview',
            content: (
                <Card>
                    <CardHeader>
                        <CardTitle>Demo Dynamic Tabs dengan Tiptap Editor</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-gray-600 dark:text-gray-400">
                            Ini adalah demo yang menggabungkan komponen Dynamic Tabs dengan Tiptap Editor 
                            untuk membuat sistem yang fleksibel dalam mengelola berbagai jenis konten.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                                    Dynamic Tabs Features
                                </h4>
                                <ul className="text-sm space-y-1 text-blue-700 dark:text-blue-400">
                                    <li>• Responsive design</li>
                                    <li>• Mobile dropdown support</li>
                                    <li>• Easy content management</li>
                                    <li>• Customizable styling</li>
                                </ul>
                            </div>
                            
                            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <h4 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                                    Tiptap Editor Features
                                </h4>
                                <ul className="text-sm space-y-1 text-green-700 dark:text-green-400">
                                    <li>• Rich text formatting</li>
                                    <li>• Multiple alignment options</li>
                                    <li>• Color and styling support</li>
                                    <li>• Export to HTML</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ),
        },
        {
            id: 'basic-editor',
            label: 'Basic Editor',
            content: (
                <Card>
                    <CardHeader>
                        <CardTitle>Basic Tiptap Editor</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            Editor sederhana untuk menguji fungsionalitas dasar.
                        </p>
                        <TiptapEditor
                            content={basicContent}
                            onChange={setBasicContent}
                            placeholder="Mulai menulis..."
                            className="min-h-[300px]"
                        />
                    </CardContent>
                </Card>
            ),
        },
        {
            id: 'letter-template',
            label: 'Template Surat',
            content: (
                <Card>
                    <CardHeader>
                        <CardTitle>Template Surat Resmi</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            Template khusus untuk membuat surat resmi dengan format standar.
                        </p>
                        <div className="space-y-4">
                            <div className="flex gap-2">
                                <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => setLetterContent(`
                                        <h2>Surat Undangan</h2>
                                        <p style="text-align: right">[TEMPAT], [TANGGAL]</p>
                                        <br>
                                        <p>Kepada Yth.<br>
                                        [NAMA_YANG_DIUNDANG]<br>
                                        [ALAMAT]</p>
                                        <br>
                                        <p><strong>Perihal: Undangan [NAMA_ACARA]</strong></p>
                                        <br>
                                        <p>Dengan hormat,</p>
                                        <p>Sehubungan dengan akan diselenggarakannya [NAMA_ACARA], maka dengan ini kami mengundang Bapak/Ibu untuk hadir pada:</p>
                                        <ul>
                                            <li><strong>Hari/Tanggal:</strong> [HARI_TANGGAL]</li>
                                            <li><strong>Waktu:</strong> [WAKTU]</li>
                                            <li><strong>Tempat:</strong> [TEMPAT_ACARA]</li>
                                        </ul>
                                        <p>Demikian undangan ini kami sampaikan. Atas kehadiran Bapak/Ibu, kami ucapkan terima kasih.</p>
                                        <br>
                                        <p style="text-align: right">
                                        Hormat kami,<br><br><br>
                                        [NAMA_PENANDATANGAN]<br>
                                        [JABATAN]
                                        </p>
                                    `)}
                                >
                                    Load Template Undangan
                                </Button>
                                <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => setLetterContent(`
                                        <h2>Surat Keterangan</h2>
                                        <p style="text-align: center"><strong>SURAT KETERANGAN</strong><br>
                                        Nomor: [NOMOR_SURAT]</p>
                                        <br>
                                        <p>Yang bertanda tangan di bawah ini:</p>
                                        <ul>
                                            <li>Nama: [NAMA_PENANDATANGAN]</li>
                                            <li>Jabatan: [JABATAN]</li>
                                            <li>Instansi: [NAMA_INSTANSI]</li>
                                        </ul>
                                        <br>
                                        <p>Dengan ini menerangkan bahwa:</p>
                                        <ul>
                                            <li>Nama: [NAMA_YANG_DITERANGKAN]</li>
                                            <li>NIK/NIM: [NIK_NIM]</li>
                                            <li>Tempat/Tgl Lahir: [TEMPAT_TGL_LAHIR]</li>
                                            <li>Alamat: [ALAMAT]</li>
                                        </ul>
                                        <br>
                                        <p>[ISI_KETERANGAN]</p>
                                        <br>
                                        <p>Demikian surat keterangan ini dibuat dengan sebenar-benarnya untuk dapat digunakan sebagaimana mestinya.</p>
                                        <br>
                                        <p style="text-align: right">
                                        [TEMPAT], [TANGGAL]<br>
                                        [JABATAN]<br><br><br>
                                        [NAMA_PENANDATANGAN]<br>
                                        [NIP/NIK]
                                        </p>
                                    `)}
                                >
                                    Load Template Keterangan
                                </Button>
                            </div>
                            
                            <TiptapEditor
                                content={letterContent}
                                onChange={setLetterContent}
                                placeholder="Template surat akan muncul di sini..."
                                className="min-h-[400px]"
                            />
                        </div>
                    </CardContent>
                </Card>
            ),
        },
        {
            id: 'full-demo',
            label: 'Full Demo',
            content: <TiptapEditorDemo />,
        },
        {
            id: 'documentation',
            label: 'Documentation',
            content: (
                <Card>
                    <CardHeader>
                        <CardTitle>Dokumentasi Penggunaan</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold mb-3">Dynamic Tabs Component</h3>
                            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                                <pre className="text-sm overflow-x-auto">
                                    <code>{`import DynamicTabs from '@/components/shared/dynamic-tabs';

const tabsData = [
    {
        id: 'tab1',
        label: 'Tab 1',
        content: <div>Content 1</div>
    },
    {
        id: 'tab2', 
        label: 'Tab 2',
        content: <div>Content 2</div>
    }
];

<DynamicTabs 
    tabs={tabsData}
    defaultTab="tab1"
    className="custom-class"
/>`}</code>
                                </pre>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-3">Tiptap Editor Component</h3>
                            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                                <pre className="text-sm overflow-x-auto">
                                    <code>{`import TiptapEditor from '@/components/ui/tiptap-editor';

const [content, setContent] = useState('');

<TiptapEditor
    content={content}
    onChange={setContent}
    placeholder="Start typing..."
    editable={true}
    className="custom-class"
/>`}</code>
                                </pre>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-3">Props & Options</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <h4 className="font-medium mb-2">Dynamic Tabs Props:</h4>
                                    <ul className="text-sm space-y-1">
                                        <li><code>tabs</code> - Array of tab objects</li>
                                        <li><code>defaultTab</code> - Initial active tab ID</li>
                                        <li><code>className</code> - Custom CSS classes</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-medium mb-2">Tiptap Editor Props:</h4>
                                    <ul className="text-sm space-y-1">
                                        <li><code>content</code> - HTML content string</li>
                                        <li><code>onChange</code> - Content change handler</li>
                                        <li><code>placeholder</code> - Placeholder text</li>
                                        <li><code>editable</code> - Enable/disable editing</li>
                                        <li><code>className</code> - Custom CSS classes</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ),
        },
    ];

    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Dynamic Tabs + Tiptap Editor Demo
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Demonstrasi penggunaan Dynamic Tabs dengan Tiptap Editor untuk sistem manajemen konten yang fleksibel.
                </p>
            </div>
            
            <DynamicTabs
                tabs={tabsData}
                defaultTab="overview"
                className="space-y-6"
            />
        </div>
    );
}
