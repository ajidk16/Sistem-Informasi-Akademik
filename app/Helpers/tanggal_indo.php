<?php

if (! function_exists('tanggalIndo')) {
    /**
     * Format tanggal ke format Indonesia (DD-MM-YYYY atau DD Month YYYY)
     *
     * @param  string|null  $tanggal
     * @param  bool  $withMonthName
     * @return string
     */
    function tanggalIndo($tanggal, $withMonthName = false)
    {
        if (! $tanggal) {
            return '-';
        }
        try {
            $date = \Carbon\Carbon::parse($tanggal);
        } catch (\Exception $e) {
            return $tanggal;
        }
        if ($withMonthName) {
            $bulan = [
                1 => 'Januari',
                'Februari',
                'Maret',
                'April',
                'Mei',
                'Juni',
                'Juli',
                'Agustus',
                'September',
                'Oktober',
                'November',
                'Desember',
            ];

            return $date->format('d').' '.$bulan[(int) $date->format('m')].' '.$date->format('Y');
        }

        return $date->format('d-m-Y');
    }
}
