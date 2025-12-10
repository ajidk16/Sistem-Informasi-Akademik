import { Header } from '@/components/header';
import { AsyncComboboxField } from '@/components/shared/async-combobox-field';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { useState } from 'react';

const Index = () => {
    const [input, setInput] = useState({
        mahasiswa_id: '',
        password_baru: '',
        konfirmasi_password_baru: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', input);
    };

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const inputPassword = [
        {
            key: 'password_baru',
            label: 'Password Baru',
            placeholder: 'Masukkan password baru...',
            show: showPassword,
            setShow: setShowPassword,
        },
        {
            key: 'konfirmasi_password_baru',
            label: 'Konfirmasi Password Baru',
            placeholder: 'Masukkan konfirmasi password baru...',
            show: showConfirmPassword,
            setShow: setShowConfirmPassword,
        },
    ];

    return (
        <div>
            <Head title="Ubah Password Mahasiswa" />
            <Header title="Ubah Password Mahasiswa" />
            <Card className="m-4">
                <CardHeader>
                    <CardTitle>Ubah Password Mahasiswa</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="col-span-2">
                            <AsyncComboboxField
                                label="Nim / Nama Mahasiswa"
                                placeholder="Cari mahasiswa berdasarkan NIM atau nama..."
                                endpoint="/api/v1/master-data/mahasiswa/search"
                                value={input.mahasiswa_id}
                                onValueChange={(value) => setInput({ ...input, mahasiswa_id: value })}
                                searchPlaceholder="Ketik NIM atau nama mahasiswa..."
                                emptyMessage="Nim / Nama Mahasiswa tidak ditemukan"
                            />
                        </div>
                        {inputPassword.map(({ key, label, placeholder, show, setShow }) => (
                            <div key={key}>
                                <Label
                                    htmlFor={key}
                                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    {label}
                                </Label>
                                <div className="relative mt-2">
                                    <Input
                                        id={key}
                                        type={show ? 'text' : 'password'}
                                        placeholder={placeholder}
                                        value={input[key as keyof typeof input]}
                                        onChange={(e) => setInput({ ...input, [key]: e.target.value })}
                                        className="pr-10"
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                                        onClick={() => setShow(!show)}
                                    >
                                        {show ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button onClick={handleSubmit}>Simpan Password Baru</Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default Index;

Index.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
