<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $role = Role::where('name', 'SUPERADMIN')->first();

        $user = User::create([
            'name' => 'Administrator',
            // 'username' => 'admin',
            'email' => 'admin@siakad.com',
            'password' => bcrypt('password'),
        ]);

        $user->assignRole($role);
        $permissions = Permission::all();

        $role->syncPermissions($permissions);

    }
}
