<?php

namespace App\Http\Controllers\Demo;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ComboboxController extends Controller
{
    /**
     * Show demo page for combobox components.
     *
     * @return \Inertia\Response
     */
    public function index(Request $request)
    {
        $filters = $request->only(['kampus', 'prodi', 'search']);

        return Inertia::render('demo/combobox/index', [
            'filters' => $filters,
            'setup_kampus' => getKampus(),
            'setup_prodi' => getProdi(),
        ]);
    }
}
