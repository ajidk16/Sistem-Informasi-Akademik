<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Traits\HasRoles;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Kampus;
use App\Models\MasterData\Fakultas;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens, HasFactory,HasRoles, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'username',
        'email_verified_at',
        'status',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = ['role_name'];

    public function socialAccounts()
    {
        return $this->hasMany(SocialAccount::class);
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function getRoleNameAttribute(): string
    {
        return $this->roles->first()->name ?? '';
    }

    public function userRoles()
    {
        return $this->belongsToMany(Role::class, 'user_roles', 'user_id', 'role_id');
    }

    public function userProdi()
    {
        return $this->belongsToMany(Prodi::class, 'user_prodi', 'user_id', 'prodi_id');
    }

    public function userKampus()
    {
        return $this->belongsToMany(Kampus::class, 'user_kampus', 'user_id', 'kampus_id');
    }

    public function userFakultas()
    {
        return $this->belongsToMany(Prodi::class, 'user_fakultas', 'user_id', 'fakultas_id');
    }

    public function getUserPermissions()
    {
        // Cache permissions for 1 hour per user
        return cache()->remember(
            "user_permissions_{$this->id}",
            3600, // 1 hour
            fn () => $this->getAllPermissions()->mapWithKeys(fn ($permission) => [$permission['name'] => true])
        );
    }

    /**
     * isSuperAdmin
     *
     * @return void
     */
    public function isSuperAdmin()
    {
        return $this->hasRole('SUPERADMIN');
    }

    public function isDosen()
    {
        return $this->hasRole('DOSEN');
    }
}
