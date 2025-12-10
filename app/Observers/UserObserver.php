<?php

namespace App\Observers;

use App\Models\User;
use Illuminate\Support\Facades\Cache;

class UserObserver
{
    public function updated(User $user): void
    {
        // Clear user permissions cache when user is updated
        Cache::forget("user_permissions_{$user->id}");
    }

    public function deleted(User $user): void
    {
        // Clear user permissions cache when user is deleted
        Cache::forget("user_permissions_{$user->id}");
    }
}
