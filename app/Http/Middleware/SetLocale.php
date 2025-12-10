<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\Session;

class SetLocale
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        $locale = $request->query('lang')
            ?? Session::get('locale')
            ?? config('app.locale', 'id');

        App::setLocale($locale);
        Session::put('locale', $locale);

        return $next($request);
    }
}
