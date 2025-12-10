import React, { useState } from 'react';
import TiptapEditor from '@/components/ui/tiptap-editor';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function TiptapEditorDemo() {
    const [content, setContent] = useState(`
        <h1>Demo Tiptap Editor</h1>
        <p>Ini adalah demo untuk <strong>Tiptap Editor</strong> yang dapat digunakan untuk membuat template surat dengan berbagai formatting.</p>
        
        <h2>Fitur-fitur yang tersedia:</h2>
        <ul>
            <li><strong>Bold text</strong></li>
            <li><em>Italic text</em></li>
            <li><u>Underlined text</u></li>
            <li><s>Strikethrough text</s></li>
        </ul>
        
        <h3>Text Alignment</h3>
        <p style="text-align: left">Teks rata kiri</p>
        <p style="text-align: center">Teks rata tengah</p>
        <p style="text-align: right">Teks rata kanan</p>
        <p style="text-align: justify">Teks rata kiri-kanan (justify). Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        
        <h3>Lists</h3>
        <ol>
            <li>Item pertama (ordered list)</li>
            <li>Item kedua</li>
            <li>Item ketiga</li>
        </ol>
        
        <blockquote>
            <p>Ini adalah contoh blockquote untuk kutipan atau highlight text penting.</p>
        </blockquote>
        
        <h3>Text Colors</h3>
        <p>Teks dengan <span style="color: #ef4444">warna merah</span>, <span style="color: #3b82f6">warna biru</span>, dan <span style="color: #10b981">warna hijau</span>.</p>
    `);

    const [editable, setEditable] = useState(true);

    const handleContentChange = (newContent: string) => {
        setContent(newContent);
    };

    const getPlainText = () => {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = content;
        return tempDiv.textContent || tempDiv.innerText || '';
    };

    const exportAsHTML = () => {
        const blob = new Blob([content], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'template-surat.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Demo Tiptap Editor untuk Template Surat</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex gap-2 flex-wrap">
                        <Button
                            onClick={() => setEditable(!editable)}
                            variant={editable ? "default" : "outline"}
                        >
                            {editable ? "Mode Edit" : "Mode Preview"}
                        </Button>
                        <Button onClick={exportAsHTML} variant="outline">
                            Export HTML
                        </Button>
                        <Button 
                            onClick={() => setContent('')} 
                            variant="outline"
                        >
                            Clear Content
                        </Button>
                        <Button 
                            onClick={() => setContent(`
                                <h1>Template Surat Resmi</h1>
                                <p style="text-align: right">Tanggal: [TANGGAL]</p>
                                <br>
                                <p>Kepada Yth.<br>
                                [NAMA_PENERIMA]<br>
                                [ALAMAT_PENERIMA]</p>
                                <br>
                                <p><strong>Perihal: [PERIHAL_SURAT]</strong></p>
                                <br>
                                <p>Dengan hormat,</p>
                                <p>[ISI_SURAT]</p>
                                <br>
                                <p>Demikian surat ini kami sampaikan. Atas perhatian dan kerjasamanya, kami ucapkan terima kasih.</p>
                                <br>
                                <p style="text-align: right">
                                Hormat kami,<br><br><br>
                                [NAMA_PENGIRIM]<br>
                                [JABATAN_PENGIRIM]
                                </p>
                            `)} 
                            variant="outline"
                        >
                            Load Template
                        </Button>
                    </div>

                    <Separator />

                    <TiptapEditor
                        content={content}
                        onChange={handleContentChange}
                        placeholder="Mulai menulis template surat Anda..."
                        editable={editable}
                        className="border-2 border-gray-200 dark:border-gray-700"
                    />
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>HTML Output</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded text-sm overflow-auto max-h-96">
                            <code>{content}</code>
                        </pre>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Plain Text Preview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded text-sm overflow-auto max-h-96 whitespace-pre-wrap">
                            {getPlainText()}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Panduan Penggunaan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h4 className="font-semibold mb-2">Formatting Toolbar:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li><strong>Bold, Italic, Underline, Strikethrough</strong> - Format teks dasar</li>
                            <li><strong>Alignment</strong> - Atur perataan teks (kiri, tengah, kanan, justify)</li>
                            <li><strong>Lists</strong> - Buat daftar berurut atau tidak berurut</li>
                            <li><strong>Headings</strong> - H1, H2, H3 untuk judul dan subjudul</li>
                            <li><strong>Colors</strong> - Pilih warna teks (hitam, merah, biru, hijau)</li>
                            <li><strong>Undo/Redo</strong> - Batalkan atau ulangi perubahan</li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="font-semibold mb-2">Keyboard Shortcuts:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li><kbd>Ctrl/Cmd + B</kbd> - Bold</li>
                            <li><kbd>Ctrl/Cmd + I</kbd> - Italic</li>
                            <li><kbd>Ctrl/Cmd + U</kbd> - Underline</li>
                            <li><kbd>Ctrl/Cmd + Z</kbd> - Undo</li>
                            <li><kbd>Ctrl/Cmd + Y</kbd> - Redo</li>
                            <li><kbd>Ctrl/Cmd + Shift + L</kbd> - Bullet list</li>
                            <li><kbd>Ctrl/Cmd + Shift + O</kbd> - Ordered list</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-2">Penggunaan untuk Template Surat:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            <li>Gunakan placeholder seperti [NAMA], [TANGGAL], [ALAMAT] untuk data dinamis</li>
                            <li>Manfaatkan alignment untuk format surat resmi (tanggal di kanan, tanda tangan di kanan)</li>
                            <li>Gunakan heading untuk judul surat dan subjek</li>
                            <li>Blockquote bisa digunakan untuk highlight informasi penting</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
