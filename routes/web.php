<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardContoller;
use App\Http\Controllers\DashboardController;
use App\Models\Home;
use Inertia\Inertia;

Route::get('/',[HomeController::class,'index'])->name('home');
Route::resource('homes', HomeController::class)->except('index');
Route::get('dashboard',[DashboardController::class,'index'])->name('dashboard');
Route::resource('Dashboard', DashboardController::class)->except('index');