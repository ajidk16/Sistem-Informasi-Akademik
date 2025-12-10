import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { QrScanner } from '@/components/qrcode/qr-scanner';
import {
    UserCheck,
    Clock,
    CheckCircle,
    XCircle,
    Users,
    Calendar,
    MapPin,
    AlertTriangle
} from 'lucide-react';

interface Student {
    id: string;
    name: string;
    nim: string;
    email: string;
    photo?: string;
    program: string;
    semester: string;
}

interface AttendanceRecord {
    id: string;
    student: Student;
    timestamp: Date;
    status: 'present' | 'late' | 'invalid';
    qrContent: string;
}

interface ClassSession {
    id: string;
    subject: 'Algoritma Pemrograman';
    lecturer: 'Dr. John Doe';
    room: 'Lab Komputer 1';
    time: '08:00 - 10:00';
    date: Date;
}

export default function AttendanceScanner() {
    const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
    const [currentSession] = useState<ClassSession>({
        id: '1',
        subject: 'Algoritma Pemrograman',
        lecturer: 'Dr. John Doe',
        room: 'Lab Komputer 1',
        time: '08:00 - 10:00',
        date: new Date()
    });

    // Mock data for student validation
    const mockStudents: Record<string, Student> = {
        '2024001': {
            id: '1',
            name: 'Joao Silva',
            nim: '2024001',
            email: 'joao.silva@student.univ.ac.id',
            photo: '',
            program: 'Teknik Informatika',
            semester: '3'
        },
        '2024002': {
            id: '2',
            name: 'Maria Santos',
            nim: '2024002',
            email: 'maria.santos@student.univ.ac.id',
            photo: '',
            program: 'Sistem Informasi',
            semester: '3'
        },
        '2024003': {
            id: '3',
            name: 'Antonio Costa',
            nim: '2024003',
            email: 'antonio.costa@student.univ.ac.id',
            photo: '',
            program: 'Teknik Informatika',
            semester: '5'
        }
    };

    const validateStudentQR = (qrContent: string): { isValid: boolean; student?: Student; message: string } => {
        try {
            // Example QR format: STUDENT:NIM:2024001:NAME:Joao Silva:SESSION:1
            if (!qrContent.startsWith('STUDENT:')) {
                return { isValid: false, message: 'Invalid QR code format' };
            }

            const parts = qrContent.split(':');
            if (parts.length < 6) {
                return { isValid: false, message: 'Invalid QR code structure' };
            }

            const nim = parts[2];
            const sessionId = parts[5];

            // Validate session
            if (sessionId !== currentSession.id) {
                return { isValid: false, message: 'QR code is for a different session' };
            }

            // Find student
            const student = mockStudents[nim];
            if (!student) {
                return { isValid: false, message: 'Student not found in database' };
            }

            // Check if already scanned
            const alreadyScanned = attendanceRecords.some(record => record.student.nim === nim);
            if (alreadyScanned) {
                return { isValid: false, message: 'Student already marked present' };
            }

            return { isValid: true, student, message: 'Valid student QR code' };
        } catch (error) {
            return { isValid: false, message: 'Error parsing QR code' };
        }
    };

    const handleScanSuccess = (qrContent: string) => {
        const validation = validateStudentQR(qrContent);

        if (validation.isValid && validation.student) {
            const now = new Date();
            const classStartTime = new Date();
            classStartTime.setHours(8, 0, 0, 0); // 08:00 AM

            const isLate = now.getTime() > classStartTime.getTime() + (15 * 60 * 1000); // 15 minutes grace period

            const record: AttendanceRecord = {
                id: Date.now().toString(),
                student: validation.student,
                timestamp: now,
                status: isLate ? 'late' : 'present',
                qrContent
            };

            setAttendanceRecords(prev => [record, ...prev]);
        } else {
            // Add invalid record for tracking
            const record: AttendanceRecord = {
                id: Date.now().toString(),
                student: {
                    id: 'unknown',
                    name: 'Unknown',
                    nim: 'N/A',
                    email: '',
                    program: '',
                    semester: ''
                },
                timestamp: new Date(),
                status: 'invalid',
                qrContent
            };

            setAttendanceRecords(prev => [record, ...prev]);
        }
    };

    const getStatusColor = (status: AttendanceRecord['status']) => {
        switch (status) {
            case 'present': return 'bg-green-100 text-green-800';
            case 'late': return 'bg-yellow-100 text-yellow-800';
            case 'invalid': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status: AttendanceRecord['status']) => {
        switch (status) {
            case 'present': return <CheckCircle className="h-4 w-4" />;
            case 'late': return <Clock className="h-4 w-4" />;
            case 'invalid': return <XCircle className="h-4 w-4" />;
            default: return <AlertTriangle className="h-4 w-4" />;
        }
    };

    const exportAttendance = () => {
        const validRecords = attendanceRecords.filter(r => r.status !== 'invalid');
        const csvContent = [
            ['NIM', 'Name', 'Program', 'Status', 'Time'].join(','),
            ...validRecords.map(record => [
                record.student.nim,
                record.student.name,
                record.student.program,
                record.status,
                record.timestamp.toLocaleTimeString()
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `attendance_${currentSession.subject}_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const presentCount = attendanceRecords.filter(r => r.status === 'present').length;
    const lateCount = attendanceRecords.filter(r => r.status === 'late').length;
    const invalidCount = attendanceRecords.filter(r => r.status === 'invalid').length;
    const totalValidAttendance = presentCount + lateCount;

    return (
        <>
            <Head title="Attendance Scanner" />

            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                        <UserCheck className="h-8 w-8" />
                        Attendance Scanner
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Scan student QR codes to mark attendance
                    </p>
                </div>

                {/* Class Session Info */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5" />
                            Current Session
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-4 gap-4">
                            <div>
                                <p className="text-sm text-gray-600">Subject</p>
                                <p className="font-semibold">{currentSession.subject}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">Lecturer</p>
                                <p className="font-semibold">{currentSession.lecturer}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-gray-500" />
                                <div>
                                    <p className="text-sm text-gray-600">Room</p>
                                    <p className="font-semibold">{currentSession.room}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 text-gray-500" />
                                <div>
                                    <p className="text-sm text-gray-600">Time</p>
                                    <p className="font-semibold">{currentSession.time}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Scanner Section */}
                    <div>
                        <QrScanner
                            onScanSuccess={handleScanSuccess}
                            onScanError={(error) => console.error('Scan error:', error)}
                            width={300}
                            height={300}
                            fps={10}
                            verbose={false}
                        />


                    </div>

                    {/* Attendance Records */}
                    <div>
                        <Card>
                            <CardHeader>
                                <CardTitle>Attendance Records</CardTitle>
                                <CardDescription>
                                    {attendanceRecords.length} total scans
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {attendanceRecords.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">
                                        <UserCheck className="h-12 w-12 mx-auto mb-4 opacity-30" />
                                        <p>No attendance records yet</p>
                                        <p className="text-sm">Scan student QR codes to mark attendance</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4 max-h-96 overflow-y-auto">
                                        {attendanceRecords.map((record) => (
                                            <div
                                                key={record.id}
                                                className="border rounded-lg p-4 space-y-3"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={record.student.photo} />
                                                            <AvatarFallback>
                                                                {record.student.name.split(' ').map(n => n[0]).join('')}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <p className="font-semibold">{record.student.name}</p>
                                                            <p className="text-sm text-gray-600">{record.student.nim}</p>
                                                        </div>
                                                    </div>
                                                    <Badge className={getStatusColor(record.status)}>
                                                        {getStatusIcon(record.status)}
                                                        <span className="ml-1 capitalize">{record.status}</span>
                                                    </Badge>
                                                </div>

                                                {record.status !== 'invalid' && (
                                                    <div className="text-sm text-gray-600 space-y-1">
                                                        <p>Program: {record.student.program}</p>
                                                        <p>Semester: {record.student.semester}</p>
                                                    </div>
                                                )}

                                                <div className="flex items-center justify-between text-xs text-gray-500">
                                                    <span>{record.timestamp.toLocaleTimeString()}</span>
                                                    <span>{record.timestamp.toLocaleDateString()}</span>
                                                </div>

                                                {record.status === 'invalid' && (
                                                    <Alert variant="destructive">
                                                        <AlertTriangle className="h-4 w-4" />
                                                        <AlertDescription className="text-xs">
                                                            Invalid QR code: {record.qrContent.substring(0, 50)}...
                                                        </AlertDescription>
                                                    </Alert>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Sample QR Codes for Testing */}
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>Sample QR Codes for Testing</CardTitle>
                        <CardDescription>
                            Scan these QR codes to test the attendance system
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-3 gap-4">
                            {Object.values(mockStudents).map((student) => (
                                <div key={student.nim} className="text-center border rounded-lg p-4">
                                    <div className="w-32 h-32 mx-auto mb-2 bg-gray-100 rounded flex items-center justify-center">
                                        <img
                                            src={`/qrcode/generate?text=STUDENT:NIM:${student.nim}:NAME:${encodeURIComponent(student.name)}:SESSION:${currentSession.id}&size=120`}
                                            alt={`QR for ${student.name}`}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <p className="font-semibold text-sm">{student.name}</p>
                                    <p className="text-xs text-gray-600">{student.nim}</p>
                                </div>
                            ))}
                        </div>
                        <Alert className="mt-4">
                            <AlertTriangle className="h-4 w-4" />
                            <AlertDescription>
                                These are sample QR codes for demonstration. In production,
                                students would generate their own QR codes from their student app.
                            </AlertDescription>
                        </Alert>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
