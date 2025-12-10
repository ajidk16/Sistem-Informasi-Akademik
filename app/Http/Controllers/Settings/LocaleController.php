<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Inertia\Inertia;

class LocaleController extends Controller
{
    public function index()
    {
        return Inertia::render('settings/locale');
    }
    public function monitor()
    {
        return Inertia::render('settings/system-monitor');
    }

    public function apiLocale()
    {
        $locale = app()->getLocale();
        $path = resource_path("js/locales/{$locale}/translation.json");

        if (! File::exists($path)) {
            return response()->json(['error' => 'Locale not found'], 404);
        }

        return response()->json(json_decode(File::get($path), true));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'value' => 'required|array',
        ]);
        // $filePath = resource_path("js/locales/{$locale}/translation.json");

        $locale = app()->getLocale();
        $langDir = resource_path("js/locales/{$locale}");
        $filePath = "{$langDir}/translation.json";

        if (! is_dir($langDir)) {
            mkdir($langDir, 0777, true);
        }

        file_put_contents($filePath, json_encode($validated['value'], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return response()->json([
            'success' => true,
            'action' => 'store',
            'file' => $filePath,
            'data' => $validated['value'],
        ]);
    }

    // Update/replace seluruh sidebar.json
    public function update(Request $request)
    {

        $validated = $request->validate([
            'value' => 'required|array',
        ]);

        $locale = app()->getLocale();
        $langDir = resource_path("js/locales/{$locale}");
        $filePath = "{$langDir}/translation.json";

        // Pastikan folder ada
        if (! is_dir($langDir)) {
            mkdir($langDir, 0777, true);
        }

        // Ambil data lama
        $old = [];
        if (file_exists($filePath)) {
            $old = json_decode(file_get_contents($filePath), true) ?: [];
        }

        // Merge data baru ke data lama (recursive)
        $merged = array_replace_recursive($old, $validated['value']);

        file_put_contents($filePath, json_encode($merged, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return response()->json([
            'success' => true,
            'action' => 'update',
            'file' => $filePath,
            'data' => $merged,
        ]);

    }

    // Delete key (bisa nested) dari sidebar.json
    public function destroy(Request $request)
    {
        dd($request->all());

        $validated = $request->validate([
            'path' => 'required|array', // misal: ["master_data", "identitas_universitas", "title"]
        ]);

        $locale = app()->getLocale();
        $langDir = resource_path("js/locales/{$locale}");
        $filePath = "{$langDir}/translation.json";

        if (! file_exists($filePath)) {
            return response()->json(['error' => 'Sidebar translation not found'], 404);
        }

        $sidebar = json_decode(file_get_contents($filePath), true);
        if (! $sidebar) {
            return response()->json(['error' => 'Sidebar not valid JSON'], 500);
        }

        $ref = &$sidebar;
        $lastKey = array_pop($validated['path']);

        foreach ($validated['path'] as $k) {
            if (! isset($ref[$k]) || ! is_array($ref[$k])) {
                return response()->json(['error' => 'Path not found'], 404);
            }
            $ref = &$ref[$k];
        }

        if (isset($ref[$lastKey])) {
            unset($ref[$lastKey]);
            file_put_contents($filePath, json_encode($sidebar, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

            return response()->json([
                'success' => true,
                'action' => 'delete',
                'data' => $sidebar,
            ]);
        } else {
            return response()->json(['error' => 'Key not found'], 404);
        }
    }
}
