import{r as u,j as e,U as g}from"./app-C8NZe3sC.js";import{D as A}from"./index-Ba8iU07Z.js";import{T as p}from"./tiptap-editor-nxFylSZM.js";import{B as d}from"./button-BIeJdtEG.js";import{C as a,b as t,c as n,a as i}from"./card-B7efeOcY.js";import{S as k}from"./separator-ct8pJ3bE.js";/* empty css            */import"./tabs-DACi5_w0.js";import"./index-CaXYokmd.js";import"./index-C8CqeAOw.js";import"./select-Dn4fETa9.js";import"./index-BdQq_4o_.js";import"./floating-ui.react-dom-DzYv_u4G.js";import"./createLucideIcon-hErx0dvP.js";import"./index-BS0s6NJq.js";import"./check-2Ae9bI7H.js";import"./with-selector-CYeSVebM.js";import"./index-DokL-nIG.js";import"./index-DhPiT6Lr.js";function N(){const[r,o]=u.useState(`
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
    `),[l,c]=u.useState(!0),h=s=>{o(s)},b=()=>{const s=document.createElement("div");return s.innerHTML=r,s.textContent||s.innerText||""},j=()=>{const s=new Blob([r],{type:"text/html"}),x=URL.createObjectURL(s),m=document.createElement("a");m.href=x,m.download="template-surat.html",document.body.appendChild(m),m.click(),document.body.removeChild(m),URL.revokeObjectURL(x)};return e.jsxs("div",{className:"max-w-6xl mx-auto p-6 space-y-6",children:[e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"Demo Tiptap Editor untuk Template Surat"})}),e.jsxs(i,{className:"space-y-4",children:[e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsx(d,{onClick:()=>c(!l),variant:l?"default":"outline",children:l?"Mode Edit":"Mode Preview"}),e.jsx(d,{onClick:j,variant:"outline",children:"Export HTML"}),e.jsx(d,{onClick:()=>o(""),variant:"outline",children:"Clear Content"}),e.jsx(d,{onClick:()=>o(`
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
                            `),variant:"outline",children:"Load Template"})]}),e.jsx(k,{}),e.jsx(p,{content:r,onChange:h,placeholder:"Mulai menulis template surat Anda...",editable:l,className:"border-2 border-gray-200 dark:border-gray-700"})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"HTML Output"})}),e.jsx(i,{children:e.jsx("pre",{className:"bg-gray-100 dark:bg-gray-800 p-4 rounded text-sm overflow-auto max-h-96",children:e.jsx("code",{children:r})})})]}),e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"Plain Text Preview"})}),e.jsx(i,{children:e.jsx("div",{className:"bg-gray-100 dark:bg-gray-800 p-4 rounded text-sm overflow-auto max-h-96 whitespace-pre-wrap",children:b()})})]})]}),e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"Panduan Penggunaan"})}),e.jsxs(i,{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Formatting Toolbar:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Bold, Italic, Underline, Strikethrough"})," - Format teks dasar"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Alignment"})," - Atur perataan teks (kiri, tengah, kanan, justify)"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Lists"})," - Buat daftar berurut atau tidak berurut"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Headings"})," - H1, H2, H3 untuk judul dan subjudul"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Colors"})," - Pilih warna teks (hitam, merah, biru, hijau)"]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Undo/Redo"})," - Batalkan atau ulangi perubahan"]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Keyboard Shortcuts:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 text-sm",children:[e.jsxs("li",{children:[e.jsx("kbd",{children:"Ctrl/Cmd + B"})," - Bold"]}),e.jsxs("li",{children:[e.jsx("kbd",{children:"Ctrl/Cmd + I"})," - Italic"]}),e.jsxs("li",{children:[e.jsx("kbd",{children:"Ctrl/Cmd + U"})," - Underline"]}),e.jsxs("li",{children:[e.jsx("kbd",{children:"Ctrl/Cmd + Z"})," - Undo"]}),e.jsxs("li",{children:[e.jsx("kbd",{children:"Ctrl/Cmd + Y"})," - Redo"]}),e.jsxs("li",{children:[e.jsx("kbd",{children:"Ctrl/Cmd + Shift + L"})," - Bullet list"]}),e.jsxs("li",{children:[e.jsx("kbd",{children:"Ctrl/Cmd + Shift + O"})," - Ordered list"]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Penggunaan untuk Template Surat:"}),e.jsxs("ul",{className:"list-disc list-inside space-y-1 text-sm",children:[e.jsx("li",{children:"Gunakan placeholder seperti [NAMA], [TANGGAL], [ALAMAT] untuk data dinamis"}),e.jsx("li",{children:"Manfaatkan alignment untuk format surat resmi (tanggal di kanan, tanda tangan di kanan)"}),e.jsx("li",{children:"Gunakan heading untuk judul surat dan subjek"}),e.jsx("li",{children:"Blockquote bisa digunakan untuk highlight informasi penting"})]})]})]})]})]})}function K(){const[r,o]=g.useState("<p>Tulis sesuatu di sini...</p>"),[l,c]=g.useState(`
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
    `),h=[{id:"overview",label:"Overview",content:e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"Demo Dynamic Tabs dengan Tiptap Editor"})}),e.jsxs(i,{className:"space-y-4",children:[e.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Ini adalah demo yang menggabungkan komponen Dynamic Tabs dengan Tiptap Editor untuk membuat sistem yang fleksibel dalam mengelola berbagai jenis konten."}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-blue-800 dark:text-blue-300 mb-2",children:"Dynamic Tabs Features"}),e.jsxs("ul",{className:"text-sm space-y-1 text-blue-700 dark:text-blue-400",children:[e.jsx("li",{children:"• Responsive design"}),e.jsx("li",{children:"• Mobile dropdown support"}),e.jsx("li",{children:"• Easy content management"}),e.jsx("li",{children:"• Customizable styling"})]})]}),e.jsxs("div",{className:"p-4 bg-green-50 dark:bg-green-900/20 rounded-lg",children:[e.jsx("h4",{className:"font-semibold text-green-800 dark:text-green-300 mb-2",children:"Tiptap Editor Features"}),e.jsxs("ul",{className:"text-sm space-y-1 text-green-700 dark:text-green-400",children:[e.jsx("li",{children:"• Rich text formatting"}),e.jsx("li",{children:"• Multiple alignment options"}),e.jsx("li",{children:"• Color and styling support"}),e.jsx("li",{children:"• Export to HTML"})]})]})]})]})]})},{id:"basic-editor",label:"Basic Editor",content:e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"Basic Tiptap Editor"})}),e.jsxs(i,{children:[e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-4",children:"Editor sederhana untuk menguji fungsionalitas dasar."}),e.jsx(p,{content:r,onChange:o,placeholder:"Mulai menulis...",className:"min-h-[300px]"})]})]})},{id:"letter-template",label:"Template Surat",content:e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"Template Surat Resmi"})}),e.jsxs(i,{children:[e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mb-4",children:"Template khusus untuk membuat surat resmi dengan format standar."}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex gap-2",children:[e.jsx(d,{size:"sm",variant:"outline",onClick:()=>c(`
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
                                    `),children:"Load Template Undangan"}),e.jsx(d,{size:"sm",variant:"outline",onClick:()=>c(`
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
                                    `),children:"Load Template Keterangan"})]}),e.jsx(p,{content:l,onChange:c,placeholder:"Template surat akan muncul di sini...",className:"min-h-[400px]"})]})]})]})},{id:"full-demo",label:"Full Demo",content:e.jsx(N,{})},{id:"documentation",label:"Documentation",content:e.jsxs(a,{children:[e.jsx(t,{children:e.jsx(n,{children:"Dokumentasi Penggunaan"})}),e.jsxs(i,{className:"space-y-6",children:[e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold mb-3",children:"Dynamic Tabs Component"}),e.jsx("div",{className:"bg-gray-100 dark:bg-gray-800 p-4 rounded-lg",children:e.jsx("pre",{className:"text-sm overflow-x-auto",children:e.jsx("code",{children:`import DynamicTabs from '@/components/shared/dynamic-tabs';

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
/>`})})})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold mb-3",children:"Tiptap Editor Component"}),e.jsx("div",{className:"bg-gray-100 dark:bg-gray-800 p-4 rounded-lg",children:e.jsx("pre",{className:"text-sm overflow-x-auto",children:e.jsx("code",{children:`import TiptapEditor from '@/components/ui/tiptap-editor';

const [content, setContent] = useState('');

<TiptapEditor
    content={content}
    onChange={setContent}
    placeholder="Start typing..."
    editable={true}
    className="custom-class"
/>`})})})]}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-lg font-semibold mb-3",children:"Props & Options"}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-medium mb-2",children:"Dynamic Tabs Props:"}),e.jsxs("ul",{className:"text-sm space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"tabs"})," - Array of tab objects"]}),e.jsxs("li",{children:[e.jsx("code",{children:"defaultTab"})," - Initial active tab ID"]}),e.jsxs("li",{children:[e.jsx("code",{children:"className"})," - Custom CSS classes"]})]})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-medium mb-2",children:"Tiptap Editor Props:"}),e.jsxs("ul",{className:"text-sm space-y-1",children:[e.jsxs("li",{children:[e.jsx("code",{children:"content"})," - HTML content string"]}),e.jsxs("li",{children:[e.jsx("code",{children:"onChange"})," - Content change handler"]}),e.jsxs("li",{children:[e.jsx("code",{children:"placeholder"})," - Placeholder text"]}),e.jsxs("li",{children:[e.jsx("code",{children:"editable"})," - Enable/disable editing"]}),e.jsxs("li",{children:[e.jsx("code",{children:"className"})," - Custom CSS classes"]})]})]})]})]})]})]})}];return e.jsxs("div",{className:"max-w-7xl mx-auto p-6",children:[e.jsxs("div",{className:"mb-6",children:[e.jsx("h1",{className:"text-3xl font-bold text-gray-900 dark:text-white",children:"Dynamic Tabs + Tiptap Editor Demo"}),e.jsx("p",{className:"text-gray-600 dark:text-gray-400 mt-2",children:"Demonstrasi penggunaan Dynamic Tabs dengan Tiptap Editor untuk sistem manajemen konten yang fleksibel."})]}),e.jsx(A,{tabs:h,defaultTab:"overview",className:"space-y-6"})]})}export{K as default};
