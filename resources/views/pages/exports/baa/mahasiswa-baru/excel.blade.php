<table>
    <thead>
        <tr>
            <th>No</th>
            <th>PMB</th>
            <th>NIM</th>
            <th>Prodi</th>
            <th>Nama</th>
            <th>Status Awal</th>
            <th>Kelulusan PMB</th>
            <th>Formulir</th>
            <th>Program</th>
            <th>Kampus</th>
            <th>Bipot</th>
            <th>Bayar</th>
        </tr>
    </thead>
    <tbody>
        @foreach($items as $i => $pm)
            <tr>
                <td>{{ $i + 1 }}</td>
                <td>{{ $pm->nopmb }}</td>
                <td>{{ optional($pm->mahasiswa)->nim ?? '-' }}</td>
                <td>{{ optional($pm->prodi)->nama_prodi ?? '-' }}</td>
                <td>{{ optional($pm->biodata)->nama ?? $pm->nama }}</td>
                <td>{{ optional($pm->status_awal)->nama ?? '-' }}</td>
                <td>{{ optional($pm->formulir)->nama ?? '-' }}</td>
                <td>{{ optional($pm->formulir)->nama ?? '-' }}</td>
                <td>{{ optional($pm->program)->nama ?? '-' }}</td>
                <td>{{ optional($pm->kampus)->nama ?? '-' }}</td>
                <td>-</td>
                <td>-</td>
            </tr>
        @endforeach
    </tbody>
</table>
