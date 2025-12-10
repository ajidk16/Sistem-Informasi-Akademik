<?php

use App\Http\Controllers\RolePermission\PermissionController;
use App\Http\Controllers\RolePermission\RoleController;
use App\Http\Controllers\RolePermission\UserController;
use App\Http\Controllers\Settings\LocaleController;
use App\Http\Controllers\RolePermission\Rfid\LogController;
use Illuminate\Support\Facades\Route;

Route::prefix('authorization')->name('authorization.')->group(function () {
    Route::resource('/permissions', PermissionController::class);
    Route::resource('roles', RoleController::class)->except('show');
    Route::resource('/users', UserController::class);
    Route::post('/change-role', [UserController::class, 'changeRole']);
    Route::get('/activity-log', [UserController::class, 'activityLog'])->name('activity-log');
    Route::get('/monitor', [LocaleController::class, 'monitor']);

    Route::get('/locales', [LocaleController::class, 'index']);
    Route::get('/locales-json', [LocaleController::class, 'apiLocale']);
    Route::post('/locales', [LocaleController::class, 'store']);
    Route::put('/locales', [LocaleController::class, 'update']);
    Route::delete('/locales', [LocaleController::class, 'destroy']);

    Route::prefix('rfid')->name('rfid.')->group(function () {
        Route::resource('logs', LogController::class)->except('show');
    });

});
