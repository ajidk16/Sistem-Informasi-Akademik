<?php

use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\DB;

if (! function_exists('getNextNIM')) {
    function getNextNIM($tahunNIM, $mhsw)
    {
        // Get FormatNIM from prodi table
        $formatNIM = DB::table('m_prodi')
            ->where('id', $mhsw['prodi_id'])
            ->value('format_nim');

        $YYYY = substr($tahunNIM, 0, 4);
        $YY = substr($tahunNIM, 2, 2);

        $tmp = $formatNIM;
        $tmp = str_replace('~YY~', $YY, $tmp);
        $tmp = str_replace('~YYYY~', $YYYY, $tmp);
        $tmp = str_replace('~PRG~', $mhsw['program_id'], $tmp);
        $tmp = str_replace('~STAWAL~', $mhsw['status_awal_id'], $tmp);

        // Prepare pattern for LIKE query
        $check = $tmp;
        $check = str_replace('~NMR3~', '___', $check);
        $check = str_replace('~NMR4~', '____', $check);
        $check = str_replace('~NMR5~', '_____', $check);

        // Get max MhswID matching the pattern
        $last = DB::table('m_mahasiswa')
            ->where('nim', 'like', $check)
            ->max('nim');

        if (empty($last)) {
            $Last = $tmp;
            $Last = str_replace('~NMR3~', '001', $Last);
            $Last = str_replace('~NMR4~', '0001', $Last);
            $Last = str_replace('~NMR5~', '00001', $Last);
        } else {
            $base = $tmp;
            $base = str_replace('~NMR3~', '', $base);
            $base = str_replace('~NMR4~', '', $base);
            $base = str_replace('~NMR5~', '', $base);

            $_lst = (int) str_replace($base, '', $last) + 1;

            $Last = $tmp;
            $Last = str_replace('~NMR3~', str_pad($_lst, 3, '0', STR_PAD_LEFT), $Last);
            $Last = str_replace('~NMR4~', str_pad($_lst, 4, '0', STR_PAD_LEFT), $Last);
            $Last = str_replace('~NMR5~', str_pad($_lst, 5, '0', STR_PAD_LEFT), $Last);
        }

        return $Last;
    }
}

if (! function_exists('sertifikatKegiatanAkademik')) {
    function sertifikatKegiatanAkademik($tahunNIM, $kegiatan_kelompok, $kegiatan)
    {
        // Get FormatNIM from prodi table
        $formatNIM = DB::table('m_kegiatan_akademik')
            ->where('id', $kegiatan)
            ->value('format_nomor');

        $YYYY = substr($tahunNIM, 0, 4);
        $YY = substr($tahunNIM, 2, 2);

        $tmp = $formatNIM;
        $tmp = str_replace('~YY~', $YY, $tmp);
        $tmp = str_replace('~YYYY~', $YYYY, $tmp);

        // Prepare pattern for LIKE query
        $check = $tmp;
        $check = str_replace('~NMR3~', '___', $check);
        $check = str_replace('~NMR4~', '____', $check);
        $check = str_replace('~NMR5~', '_____', $check);
        $last = DB::table('m_prodi_kegiatan_presensi')
            ->where('kegiatan_kelompok_id', $kegiatan_kelompok)
            ->where('nomor_sertifikat', 'like', $check)
            ->max('nomor_sertifikat');
        // Get max MhswID matching the pattern

        if (empty($last)) {
            $Last = $tmp;
            $Last = str_replace('~NMR3~', '001', $Last);
            $Last = str_replace('~NMR4~', '0001', $Last);
            $Last = str_replace('~NMR5~', '00001', $Last);
        } else {
            $base = $tmp;
            $base = str_replace('~NMR3~', '', $base);
            $base = str_replace('~NMR4~', '', $base);
            $base = str_replace('~NMR5~', '', $base);

            $_lst = (int) str_replace($base, '', $last) + 1;

            $Last = $tmp;
            $Last = str_replace('~NMR3~', str_pad($_lst, 3, '0', STR_PAD_LEFT), $Last);
            $Last = str_replace('~NMR4~', str_pad($_lst, 4, '0', STR_PAD_LEFT), $Last);
            $Last = str_replace('~NMR5~', str_pad($_lst, 5, '0', STR_PAD_LEFT), $Last);
        }

        return $Last;
    }
}

if (! function_exists('encode')) {

    function encode(int|string $id): string
    {
        // Encrypt => base64 => jadikan URL-safe (ganti +/ dan buang =)
        return rtrim(strtr(base64_encode(Crypt::encryptString((string) $id)), '+/', '-_'), '=');
    }

}

if (! function_exists('decode')) {

    function decode(string $token): int
    {
        try {
            $b64 = strtr($token, '-_', '+/');
            $b64 = $b64.str_repeat('=', (4 - strlen($b64) % 4) % 4);
            $plain = Crypt::decryptString(base64_decode($b64));

            return (int) $plain;
        } catch (\Throwable $e) {
            abort(404, 'Invalid encoded ID');
        }
    }

}
