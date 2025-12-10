<?php

namespace App\Http\Controllers\RolePermission;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role; // import Controller

class RoleController extends Controller implements HasMiddleware // Implement Middleware Spatie
{
    public static function middleware()
    {
        return [
            new Middleware('permission:authorization.roles.index', only: ['index']),
            new Middleware('permission:authorization.roles.create', only: ['create', 'store']),
            new Middleware('permission:authorization.roles.update', only: ['edit', 'update']),
            new Middleware('permission:authorization.roles.delete', only: ['destroy']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
//        $start = microtime(true);
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        // get roles
        $roles = Role::select('id', 'name')
            ->with('permissions:id,name')
            ->when($request->search, fn ($search) => $search->where('name', 'like', '%'.$request->search.'%'))
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();
//        $end = microtime(true);

        // render view
        return inertia('authorization/roles/index', [
            'roles' => $roles,
            'currentPage' => $currentPage,
            'perPage' => $perPage]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // get permissions
        $data = Permission::orderBy('name')->pluck('name', 'id');
        $collection = collect($data);
        $permissions = [];
        foreach ($collection as $perm) {
            $parts = explode('.', $perm);
            $group = $parts[0] ?? '-';
            $subgroup = $parts[1] ?? '-';
            $subsubgroup = $parts[2] ?? null;
            $key = $group;
            if ($subgroup && $subgroup !== '-') {
                $key .= '.'.$subgroup;
            }
            if ($subsubgroup) {
                $key .= '.'.$subsubgroup;
            }
            if (! isset($permissions[$key])) {
                $permissions[$key] = [];
            }
            $permissions[$key][] = $perm;
        }

        // render view
        return inertia('authorization/roles/create', ['permissions' => $permissions]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // validate request
        $request->validate([
            'name' => 'required|min:3|max:255|unique:roles',
            'selectedPermissions' => 'required|array|min:1',
        ]);

        // create new role data
        $role = Role::create(['name' => $request->name]);

        // give permissions to role
        $role->givePermissionTo($request->selectedPermissions);
        Artisan::call('optimize:clear');

        // render view
        return to_route('authorization.roles.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Role $role)
    {
        // get permissions
        $data = Permission::orderBy('name')->pluck('name', 'id');
        $collection = collect($data);
        $permissions = [];
        foreach ($collection as $perm) {
            $parts = explode('.', $perm);
            $group = $parts[0] ?? '-';
            $subgroup = $parts[1] ?? '-';
            $subsubgroup = $parts[2] ?? null;
            $key = $group;
            if ($subgroup && $subgroup !== '-') {
                $key .= '.'.$subgroup;
            }
            if ($subsubgroup) {
                $key .= '.'.$subsubgroup;
            }
            if (! isset($permissions[$key])) {
                $permissions[$key] = [];
            }
            $permissions[$key][] = $perm;
        }

        // load permissions
        $role->load('permissions');

        // render view
        return inertia('authorization/roles/edit', ['role' => $role, 'permissions' => $permissions]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Role $role)
    {
        // validate request
        $request->validate([
            'name' => 'required|min:3|max:255|unique:roles,name,'.$role->id,
            'selectedPermissions' => 'required|array|min:1',
        ]);

        // update role data
        $role->update(['name' => $request->name]);

        // give permissions to role
        $role->syncPermissions($request->selectedPermissions);
        Artisan::call('optimize:clear');

        // render view
        return to_route('authorization.roles.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Role $role)
    {
        // delete role data
        $role->delete();
        Artisan::call('optimize:clear');

        // render view
        return back();
    }
}
