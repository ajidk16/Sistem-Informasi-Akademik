<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Kalender Akademik - {{ $tahunAkademik->nama_tahun_akademik }} ({{ $tahunAkademik->tahun }})</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 0; }
        .header { text-align: center; margin-bottom: 8px; }
        .logo { width: 80px; margin-bottom: 8px; }
        .title { font-size: 1.5em; font-weight: bold; }
        .subtitle { font-size: 1.1em; margin-bottom: 8px; }
        .divider { border-top: 1.5px solid #888; margin: 10px 0 18px 0; }
        .container { display: flex; flex-direction: row; gap: 24px; align-items: flex-start; }
        .legend { width: 320px; min-width: 260px; }
        .legend-section { margin-bottom: 18px; }
        .legend-label { font-weight: bold; margin-bottom: 4px; }
        .legend-item { margin-bottom: 6px; display: flex; align-items: flex-start; }
        .color-box { display: inline-block; width: 16px; height: 16px; margin-right: 8px; border-radius: 2px; vertical-align: middle; }
        .green { background: #00b050; }
        .blue { background: #0070c0; }
        .red { background: #c00000; }
        .yellow { background: #ffc000; }
        .cyan { background: #00b0f0; }
        .gray { background: #bfbfbf; }
        .magenta { background: #c000ff; }
        .legend-desc { font-size: 0.98em; }
        .calendar-table-wrap { flex: 1; }
        .table { width: 100%; border-collapse: collapse; margin-top: 0; }
        .table th, .table td {
            border: 1px solid #aaa;
            padding: 4px 8px;
            text-align: center;
            font-size: 0.95em;
            min-width: 32px;
            height: 28px;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        .table th { background: #f3f3f3; }
        .table .green, .table .blue, .table .red, .table .yellow, .table .cyan, .table .gray, .table .magenta {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }
        @media print {
            .no-print { display: none; }
            .container { gap: 12px; }

        }
    </style>
</head>
<body>
    <div class="header">
        <img src="{{ asset('sci-logo.png') }}" class="logo" alt="Logo"/>
        <div class="title">Politeknik Siber Cerdika Internasional</div>
        <div style="font-size:0.98em;">Penambangan, Kec. Sedong<br>Telp. 08213005382, Fax.</div>
        <div class="subtitle">Kalender Akademik - {{ $tahunAkademik->nama_tahun_akademik }} ({{ $tahunAkademik->tahun }})</div>
    </div>
    <div class="divider"></div>
    <div class="container">
        <div class="legend">
            <div class="legend-section">
                <div class="legend-label">Awal Semester</div>
                <div class="legend-item"><span class="color-box green"></span><span class="legend-desc">Tanggal Pengambilan KRS:<br><b>{{ tanggalIndo($tahunAkademik->waktu_krs_mulai) }} ~ {{ tanggalIndo($tahunAkademik->waktu_krs_selesai) }}</b></span></div>
                <div class="legend-item"><span class="color-box blue"></span><span class="legend-desc">Tanggal Pembayaran Kuliah:<br><b>{{ tanggalIndo($tahunAkademik->waktu_bayar_mulai) }} ~ {{ tanggalIndo($tahunAkademik->waktu_bayar_selesai) }}</b></span></div>
            </div>
            <div class="legend-section">
                <div class="legend-label">Perkuliahan</div>
                <div class="legend-item"><span class="color-box red"></span><span class="legend-desc">Tanggal Perkuliahan Berjalan:<br><b>{{ tanggalIndo($tahunAkademik->waktu_kuliah_mulai) }} ~ {{ tanggalIndo($tahunAkademik->waktu_kuliah_selesai) }}</b></span></div>
                <div class="legend-item"><span class="color-box yellow"></span><span class="legend-desc">Tanggal Ujian Tengah Semester:<br><b>{{ tanggalIndo($tahunAkademik->waktu_uts_mulai) }} ~ {{ tanggalIndo($tahunAkademik->waktu_uts_selesai) }}</b></span></div>
                <div class="legend-item"><span class="color-box cyan"></span><span class="legend-desc">Tanggal Ujian Akhir Semester:<br><b>{{ tanggalIndo($tahunAkademik->waktu_uas_mulai) }} ~ {{ tanggalIndo($tahunAkademik->waktu_uas_selesai) }}</b></span></div>
            </div>
            <div class="legend-section">
                <div class="legend-label">Akhir Semester</div>
                <div class="legend-item"><span class="color-box gray"></span><span class="legend-desc">Tanggal Finalisasi Penilaian:<br><b>{{ tanggalIndo($tahunAkademik->tanggal_nilai) }}</b></span></div>
                <div class="legend-item"><span class="color-box magenta"></span><span class="legend-desc">Tanggal Batas Pengajuan Cuti:<br><b>{{ tanggalIndo($tahunAkademik->set_cuti) }}</b></span></div>
            </div>
        </div>
        <div class="calendar-table-wrap">
            <table class="table">
                <thead>
                    <tr>
                        <th></th>
                        <th>Feb</th>
                        <th>Mar</th>
                        <th>Mei</th>
                        <th>Jul</th>
                        <th>Ags</th>
                        <th>Sep</th>
                    </tr>
                </thead>
                <tbody>
                @for ($i = 1; $i <= 14; $i++)
                    <tr>
                        <td>{{ str_pad($i, 2, '0', STR_PAD_LEFT) }}</td>
                        <td class="{{ $i == 1 ? 'blue' : '' }}">{{ $i == 1 ? '01' : str_pad($i, 2, '0', STR_PAD_LEFT) }}</td>
                        <td class="{{ $i == 1 ? 'green' : '' }}">{{ $i == 1 ? '01' : str_pad($i, 2, '0', STR_PAD_LEFT) }}</td>
                        <td class="{{ $i == 3 ? 'yellow' : '' }}">{{ $i == 3 ? '03' : str_pad($i, 2, '0', STR_PAD_LEFT) }}</td>
                        <td class="{{ $i == 5 ? 'cyan' : '' }}">{{ $i == 5 ? '05' : str_pad($i, 2, '0', STR_PAD_LEFT) }}</td>
                        <td class="">{{ str_pad($i, 2, '0', STR_PAD_LEFT) }}</td>
                        <td class="{{ $i == 1 ? 'magenta' : '' }}">{{ $i == 1 ? '01' : str_pad($i, 2, '0', STR_PAD_LEFT) }}</td>
                    </tr>
                @endfor
                <tr>
                    <td>21</td>
                    <td></td><td></td><td></td><td></td>
                    <td class="gray">21</td>
                    <td></td>
                </tr>
                </tbody>
            </table>
        </div>
    </div>
    <div class="no-print" style="margin: 24px 0; text-align: center;">
        <a  class="btn btn-primary" href="" style="padding: 8px 24px; font-size: 1em;">Kembali</a>
    </div>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        // Automatically print when the document is ready
        setTimeout(
            function() {
                window.print();
            }, 1000
        )
    });
</script>
</body>
</html>
