<?php

namespace App\Http\Controllers\DBPTA;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ProposalController extends Controller
{
    public function index()
    {
        return inertia('dbpta/proposal/index');
    }
}
