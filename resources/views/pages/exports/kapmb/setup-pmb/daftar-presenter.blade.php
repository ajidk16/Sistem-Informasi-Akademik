@extends('layouts.export')

@section('title', 'Daftar Presenter')
@section('content')
    <table>
        <thead>
            <tr>
                <th style="width:55px">#</th>
                <th style="width:105px">Kode</th>
                <th>Nama</th>
                <th style="width:80px">Status</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($daftarPresenter as $index => $item)
                @php $non = strtolower($item['Status']) !== 'aktif'; @endphp
                <tr>
                    <td>{{ $item['#'] }}</td>
                    <td>{{ $item->kode }}</td>
                    <td>{{ $item->nama }}</td>
                    <td>
                        @if ($item->status)
                            <span class="print-badge" style="border-color: #10b981; color: #10b981;">Aktif</span>
                        @else
                            <span class="print-badge" style="border-color: #6b7280; color: #6b7280;">Nonaktif</span>
                        @endif
                    </td>
                    <!-- {{-- <td><span class="status {{ $non ? 'muted' : '' }}">{{ $item->status }}</span></td> --}} -->
                </tr>
            @endforeach
        </tbody>
    </table>
@endsection
