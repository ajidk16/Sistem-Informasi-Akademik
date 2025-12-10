<?php

namespace App\Helpers;

use Illuminate\Support\Facades\DB;

class ResponseFormatter
{
    public static function paginated($data, $pagination = null, $message = 'success', $code = 200)
    {
        return response()->json([
            'code' => $code,
            'message' => $message,
            'data' => $data,
            'pagination' => $pagination,
        ], $code);
    }

    public static function success($data = null, $message = 'success', $code = 200)
    {
        return response()->json([
            'code' => $code,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    public static function error($message = 'error', $code = 500, $data = null)
    {
        return response()->json([
            'code' => $code,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    public static function notFound($message = 'not found', $code = 404, $data = null)
    {
        return response()->json([
            'code' => $code,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    public static function unauthorized($message = 'unauthorized', $code = 401, $data = null)
    {
        return response()->json([
            'code' => $code,
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    public static function noUrutAPL(string $table, string $kode = 'APL', string $kolom = 'nomor_aplikan')
    {
        // $year = now()->format('y');
        // $prefix = $year.$kode;

        // // Ambil data terakhir berdasarkan prefix tahun + kode
        // $last = DB::table($table)
        //     ->where($kolom, 'like', $prefix.'%')
        //     ->orderBy($kolom, 'desc')
        //     ->first();

        // if ($last) {
        //     $lastNumber = (int) substr($last->$kolom, -3);
        //     $newNumber = $lastNumber + 1;
        // } else {
        //     $newNumber = 1;
        // }

        // $formatted = str_pad($newNumber, 4, '0', STR_PAD_LEFT);

        // return $prefix.$formatted;
        $width  = 4;
        $year   = now()->format('y');
        $prefix = $year.$kode;

        $last = DB::table($table)
            ->where($kolom, 'like', $prefix.'%')
            // urutkan berdasarkan CAST numerik supaya benar
            ->orderByRaw("CAST(SUBSTRING($kolom, ? + 1) AS UNSIGNED) DESC", [strlen($prefix)])
            ->first();

        $lastNumber = 0;
        if ($last) {
            if (preg_match('/^'.preg_quote($prefix, '/').'(\d+)$/', $last->$kolom, $m)) {
                $lastNumber = (int) $m[1]; // ambil seluruh angka di belakang prefix
            }
        }

        $newNumber = $lastNumber + 1;
        $formatted = str_pad((string) $newNumber, $width, '0', STR_PAD_LEFT);
        return $prefix.$formatted;
    }

    public static function generateKodeTransaksi(string $table, string $kolom = 'code')
    {
        $year = now()->format('Y'); // 2025
        $prefix = $year;

        // Cari transaksi terakhir di tahun ini
        $last = DB::table($table)
            ->where($kolom, 'like', $prefix.'%')
            ->orderBy($kolom, 'desc')
            ->first();

        if ($last) {
            $lastNumber = (int) substr($last->$kolom, -4); // Ambil 4 digit terakhir
            $newNumber = $lastNumber + 1;
        } else {
            $newNumber = 1;
        }

        $formatted = str_pad($newNumber, 4, '0', STR_PAD_LEFT); // 0001, 0002, dst

        return $prefix.$formatted;
    }
}
