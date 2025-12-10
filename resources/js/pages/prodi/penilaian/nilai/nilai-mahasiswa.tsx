import { InfoItem } from '@/components/shared/info-item';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCard, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Errors } from '@/types/prodi/kegiatan-akademik/kegiatan';
import { Krs } from '@/types/trx/krs';
import { router, usePage } from '@inertiajs/react';
import axios from 'axios';
import { debounce } from 'lodash';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import { TypeData } from '../edit';

export const useDebounce = <T extends unknown[]>(callback: (...args: T) => void, delay: number) => {
    const debouncedCallback = useCallback(debounce(callback, delay), [callback, delay]);
    return debouncedCallback;
};

const NilaiMahasiswa = () => {
    const { id, detail_jadwal_kuliah, data_krs } = usePage<TypeData>().props;
    const [studentsData, setStudentsData] = useState<Krs[]>(data_krs.data);

    // const updateNilaiMahasiswa = (krsData: Krs) => {
    //     const routeName = 'prodi.penilaian.update-krs';

    //     console.log('Sending update for:', krsData);
    //     const payload = {
    //         presensi: krsData.presensi,
    //         tugas_1: krsData.tugas_1,
    //         tugas_2: krsData.tugas_2,
    //         tugas_3: krsData.tugas_3,
    //         tugas_4: krsData.tugas_4,
    //         tugas_5: krsData.tugas_5,
    //         uts: krsData.uts,
    //         uas: krsData.uas,
    //     };

    //     // put();
    //     // router.put(route(routeName, krsData.jadwal_id), payload);
    // };

    // const debouncedUpdate = useDebounce(updateNilaiMahasiswa, 5000);

    const handleInputChange = async (item: Krs, field: keyof Krs, value: string) => {
        const numericValue = value === '' ? null : Number(value);
        const updatedStudent = { ...item, [field]: numericValue };

        setStudentsData((prevData) => prevData.map((student) => (student.id === item.id ? updatedStudent : student)));

        const nilaiAkhir =
            (updatedStudent.presensi || 0) * (detail_jadwal_kuliah.presensi / 100) +
            (updatedStudent.tugas_1 || 0) * (detail_jadwal_kuliah.tugas1 / 100) +
            (updatedStudent.tugas_2 || 0) * (detail_jadwal_kuliah.tugas2 / 100) +
            (updatedStudent.tugas_3 || 0) * (detail_jadwal_kuliah.tugas3 / 100) +
            (updatedStudent.tugas_4 || 0) * (detail_jadwal_kuliah.tugas4 / 100) +
            (updatedStudent.tugas_5 || 0) * (detail_jadwal_kuliah.tugas5 / 100) +
            (updatedStudent.uts || 0) * (detail_jadwal_kuliah.uts / 100) +
            (updatedStudent.uas || 0) * (detail_jadwal_kuliah.uas / 100);

        const grade = await axios.get(route('prodi.penilaian.grade-nilai'), { params: { nilai: nilaiAkhir } });

        console.log('grade', grade?.data);

        const studentWithNilaiAkhir = { ...updatedStudent, nilai_akhir: nilaiAkhir, grade_nilai: grade?.data?.data ?? '' };
        // const studentWithNilaiAkhir = { ...updatedStudent, nilai_akhir: nilaiAkhir };

        setStudentsData((prevData) => prevData.map((student) => (student.id === item.id ? studentWithNilaiAkhir : student)));
    };

    const handleSave = () => {
        const options = {
            onSuccess: () => {
                toast.success('Data berhasil disimpan');
            },

            onError: (errors: Errors) => {
                toast.error('Terjadi kesalahan saat menyimpan kegiatan', {
                    description: errors[Object.keys(errors)[0]],
                });
            },
            preserveScroll: true,
        };
        // Save logic here
        const formattedData = studentsData.map((student) => ({
            id: student.id,
            presensi: student.presensi,
            tugas_1: student.tugas_1,
            tugas_2: student.tugas_2,
            tugas_3: student.tugas_3,
            tugas_4: student.tugas_4,
            tugas_5: student.tugas_5,
            uts: student.uts,
            uas: student.uas,
            nilai_akhir: student.nilai_akhir,
            grade_nilai: student.grade_nilai,
        }));

        router.put(route('prodi.penilaian.update-krs', { id: id }), { data: formattedData }, options);
    };

    return (
        <Card className="my-4">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>Nilai Mahasiswa</CardTitle>
                    <Button onClick={handleSave}>Simpan</Button>
                </div>
            </CardHeader>
            <CardContent>
                <TableCard>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>NPM</TableHead>
                                <TableHead>Mahasiswa</TableHead>
                                <TableHead>Grade</TableHead>
                                <TableHead>PRS</TableHead>
                                <TableHead>
                                    <div>Presensi</div>
                                    <div>{detail_jadwal_kuliah.presensi}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>Tugas 1</div>
                                    <div>{detail_jadwal_kuliah.tugas1}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>Tugas 2</div>
                                    <div>{detail_jadwal_kuliah.tugas2}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>Tugas 3</div>
                                    <div>{detail_jadwal_kuliah.tugas3}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>Presentase</div>
                                    <div>{detail_jadwal_kuliah.tugas4}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>Lab</div>
                                    <div>{detail_jadwal_kuliah.tugas5}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>UTS</div>
                                    <div>{detail_jadwal_kuliah.uts}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>UAS</div>
                                    <div>{detail_jadwal_kuliah.uas}%</div>
                                </TableHead>
                                <TableHead>
                                    <div>Nilai Akhir</div>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {studentsData.length > 0 ? (
                                studentsData.map((item, index) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>{item?.mahasiswa?.nim}</TableCell>
                                        <TableCell>{item?.mahasiswa?.nama}</TableCell>
                                        <TableCell>{item.grade_nilai ?? '-'}</TableCell>
                                        <TableCell>
                                            <InfoItem value={100} subvalue="x" />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.presensi ?? ''}
                                                onChange={(e) => handleInputChange(item, 'presensi', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.tugas_1 ?? ''}
                                                onChange={(e) => handleInputChange(item, 'tugas_1', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.tugas_2 ?? ''}
                                                onChange={(e) => handleInputChange(item, 'tugas_2', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.tugas_3 ?? ''}
                                                onChange={(e) => handleInputChange(item, 'tugas_3', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.tugas_4 ?? ''}
                                                onChange={(e) => handleInputChange(item, 'tugas_4', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.tugas_5 ?? ''}
                                                onChange={(e) => handleInputChange(item, 'tugas_5', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.uts ?? ''}
                                                onChange={(e) => handleInputChange(item, 'uts', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Input
                                                max={100}
                                                className="w-20"
                                                type="number"
                                                value={item.uas ?? ''}
                                                onChange={(e) => handleInputChange(item, 'uas', e.target.value)}
                                            />
                                        </TableCell>
                                        <TableCell>{item.nilai_akhir ?? '-'}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={14} className="text-center">
                                        Data tidak ditemukan
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableCard>
            </CardContent>
        </Card>
    );
};

export default NilaiMahasiswa;
