import React from 'react';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function QrCodeDemo() {
    const qrCodeExamples = [
        {
            title: 'Static QR Code',
            description: 'Simple static QR code for website URL',
            code: `<img
    src="/api/qrcode?text=https://siakad.com&size=200"
    alt="QR Code"
    className="w-48 h-48"
/>`,
            preview: '/api/qrcode?text=https://siakad.com&size=200'
        },
        {
            title: 'QR Code with Logo',
            description: 'QR code with embedded logo',
            code: `<img
    src="/api/qrcode?text=https://siakad.com&size=256&with_logo=true"
    alt="QR Code with Logo"
    className="w-64 h-64"
/>`,
            preview: '/api/qrcode?text=https://siakad.com&size=256&with_logo=true'
        },
        {
            title: 'Contact vCard QR',
            description: 'QR code containing contact information',
            code: `const vcard = "BEGIN:VCARD\\nVERSION:3.0\\nFN:John Doe\\nORG:SIAKAD\\nTEL:+62123456789\\nEMAIL:john@siakad.com\\nEND:VCARD";

<img
    src={\`/api/qrcode?text=\${encodeURIComponent(vcard)}&size=200\`}
    alt="Contact QR Code"
    className="w-48 h-48"
/>`,
            preview: `/api/qrcode?text=${encodeURIComponent("BEGIN:VCARD\nVERSION:3.0\nFN:John Doe\nORG:SIAKAD\nTEL:+62123456789\nEMAIL:john@siakad.com\nEND:VCARD")}&size=200`
        },
        {
            title: 'WiFi QR Code',
            description: 'QR code for WiFi connection',
            code: `const wifiConfig = "WIFI:T:WPA;S:MyNetwork;P:MyPassword;;";

<img
    src={\`/api/qrcode?text=\${encodeURIComponent(wifiConfig)}&size=200\`}
    alt="WiFi QR Code"
    className="w-48 h-48"
/>`,
            preview: `/api/qrcode?text=${encodeURIComponent("WIFI:T:WPA;S:MyNetwork;P:MyPassword;;")}&size=200`
        }
    ];

    return (
        <>
            <Head title="QR Code Examples" />

            <div className="container mx-auto p-6 max-w-6xl">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">QR Code Implementation Examples</h1>
                    <p className="text-muted-foreground mt-2">
                        Examples of how to implement QR codes in your application
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {qrCodeExamples.map((example, index) => (
                        <Card key={index}>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="text-lg">{example.title}</CardTitle>
                                    <Badge variant="outline">Example {index + 1}</Badge>
                                </div>
                                <CardDescription>{example.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* Preview */}
                                <div className="flex justify-center p-4 bg-gray-50 rounded-lg">
                                    <img
                                        src={example.preview}
                                        alt={example.title}
                                        className="w-32 h-32"
                                    />
                                </div>

                                {/* Code */}
                                <div className="relative">
                                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
                                        <code>{example.code}</code>
                                    </pre>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* API Documentation */}
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>API Parameters</CardTitle>
                        <CardDescription>
                            Available parameters for the QR code generation endpoint
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse border border-gray-300">
                                <thead>
                                    <tr className="bg-gray-50">
                                        <th className="border border-gray-300 px-4 py-2 text-left">Parameter</th>
                                        <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
                                        <th className="border border-gray-300 px-4 py-2 text-left">Default</th>
                                        <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2 font-mono">text</td>
                                        <td className="border border-gray-300 px-4 py-2">string</td>
                                        <td className="border border-gray-300 px-4 py-2">-</td>
                                        <td className="border border-gray-300 px-4 py-2">Content to encode in QR code</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2 font-mono">size</td>
                                        <td className="border border-gray-300 px-4 py-2">integer</td>
                                        <td className="border border-gray-300 px-4 py-2">256</td>
                                        <td className="border border-gray-300 px-4 py-2">Size in pixels (128, 256, 512, 1024)</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2 font-mono">format</td>
                                        <td className="border border-gray-300 px-4 py-2">string</td>
                                        <td className="border border-gray-300 px-4 py-2">png</td>
                                        <td className="border border-gray-300 px-4 py-2">Output format (png, svg, eps)</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2 font-mono">error_correction</td>
                                        <td className="border border-gray-300 px-4 py-2">string</td>
                                        <td className="border border-gray-300 px-4 py-2">M</td>
                                        <td className="border border-gray-300 px-4 py-2">Error correction level (L, M, Q, H)</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2 font-mono">with_logo</td>
                                        <td className="border border-gray-300 px-4 py-2">boolean</td>
                                        <td className="border border-gray-300 px-4 py-2">false</td>
                                        <td className="border border-gray-300 px-4 py-2">Include logo overlay</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
