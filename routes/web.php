<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('public/home');
})->name('home');

Route::get('/about', function () {
    return Inertia::render('public/about');
})->name('about');

Route::get('/service', function () {
    return Inertia::render('public/service');
})->name('service');

Route::get('/product', function () {
    return Inertia::render('public/product');
})->name('product');

Route::get('/information', function () {
    return Inertia::render('public/information');
})->name('information');

Route::get('/contact', function () {
    return Inertia::render('public/contact');
})->name('contact');



Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
