<?php

namespace App\Http\Controllers\RolePermission;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\MasterData\Prodi;
use App\Models\MasterData\Fakultas;
use App\Models\MasterData\Kampus;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Artisan;
use Spatie\Activitylog\Models\Activity; // import Controller
use Spatie\Permission\Models\Role;

class UserController extends Controller implements HasMiddleware
{
    public static function middleware()
    {
        return [
            new Middleware('permission:authorization.users.index', only : ['index']),
            new Middleware('permission:authorization.users.create', only : ['create', 'store']),
            new Middleware('permission:authorization.users.update', only : ['edit', 'update   ']),
            new Middleware('permission:authorization.users.delete', only : ['destroy']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        // get all users
        $users = User::with('roles')
            ->when(request('search'), fn ($query) => $query->where('name', 'like', '%'.request('search').'%'))
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // render view
        return inertia('authorization/users/index', [
            'users' => $users,
            'currentPage' => $currentPage,
            'perPage' => $perPage,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        // get roles
        $roles = Role::latest()->with('permissions')->get();

        // render view
        return inertia('authorization/users/create', ['roles' => $roles]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        // validate request
        $request->validate([
            'name' => 'required|min:3|max:255',
            'username' => 'required|unique:users',
            'email' => 'required|email|unique:users',
            'password' => 'required|confirmed|min:4',
            'selectedRoles' => 'required|array|min:1',
        ]);

        // create user
        $user = User::create([
            'name' => $request->name,
            'username' => $request->username,
            'status' => $request->status,
            'email' => $request->email,
            'password' => bcrypt($request->password),
        ]);
        $roleId = Role::whereIn('name', $request->selectedRoles)->select('id')->pluck('id');
        $selectedRoles = $request->selectedRoles;

        $user->userRoles()->attach($roleId);
        // attach roles
        $user->assignRole(end($selectedRoles));

        // render view
        return to_route('authorization.users.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        // load relationship
        $user->load('roles', 'roles.permissions');

        // render view
        return inertia('authorization/users/show', ['user' => $user]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(User $user)
    {
        // get roles
        $roles = Role::with('permissions')->get();
        $fakultas = Fakultas::orderBy('kode_fakultas')->get();
        $prodi = Prodi::orderBy('kode_prodi')->get();
        $kampus = Kampus::orderBy('kode')->get();
        // load roles
        $user->load(['roles.permissions', 'userRoles','userProdi','userFakultas','userKampus']);

        return inertia('authorization/users/edit', [
            'user'      => $user,
            'roles'     => $roles,
            'fakultas'  => $fakultas,
            'prodi'     => $prodi,
            'kampus'    => $kampus,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        // validate request
        $request->validate([
            'name' => 'required|min:3|max:255',
            'username' => 'required|unique:users,username,'.$user->id,
            'email' => 'required|email|unique:users,email,'.$user->id,
            'selectedRoles' => 'required|array|min:1',
        ]);
        $selectedRoles = $request->selectedRoles;

        // update user data
        $user->update([
            'username' => $request->username,
            'status' => $request->status,
            'name' => $request->name,
            'email' => $request->email,
        ]);


        $roleId = Role::whereIn('name', $request->selectedRoles)->select('id')->pluck('id');

        $user->userRoles()->sync($roleId);
        $user->userKampus()->sync($request->selectedKampus);
        $user->userProdi()->sync($request->selectedProdi);
        $user->userFakultas()->sync($request->selectedFakultas);
        // attach roles
        $user->syncRoles(end($selectedRoles));

        if(auth()->user()->id == $user->id){
            return to_route('dashboard');
        }
        // render view
        return to_route('authorization.users.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        // delete user data
        $user->delete();

        // render view
        return back();
    }

    public function changeRole(Request $request)
    {
        $request->validate([
            'role' => 'required|string',
        ]);
        $user = auth()->user();
        $user->syncRoles($request->role);
        // artisan optimize clear
        Artisan::call('optimize:clear');

        return to_route('dashboard');
    }

    public function activityLog(Request $request)
    {
        $currentPage = $request->input('page', 1);
        $perPage = $request->input('per_page', 10);
        // get activity log
        $activityLogs = Activity::query()
            ->latest()
            ->paginate($perPage, ['*'], 'page', $currentPage)
            ->withQueryString();

        // render view
        return inertia('authorization/users/activity-log', [
            'activity' => $activityLogs,
        ]);
    }
}
