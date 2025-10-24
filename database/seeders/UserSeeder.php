<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Jalankan seeder untuk tabel users.
     */
    public function run(): void
    {
        // Admin
        User::firstOrCreate(
            ['email' => 'admin@logis.com'],
            [
                'name' => 'Admin Utama',
                'phone' => '081234567890',
                'password' => Hash::make('password'),
                'role' => 'admin',
                'status' => 'active',
            ]
        );

        // Shipper individu
        User::firstOrCreate(
            ['email' => 'shipper@logis.com'],
            [
                'name' => 'Akbar Shipper',
                'phone' => '081111111111',
                'password' => Hash::make('password'),
                'role' => 'shipper',
                'status' => 'active',
            ]
        );

        // Shipper perusahaan
        User::firstOrCreate(
            ['email' => 'shipper_company@logis.com'],
            [
                'name' => 'PT Maju Jaya',
                'phone' => '082222222222',
                'password' => Hash::make('password'),
                'role' => 'shipper_company',
                'status' => 'active',
            ]
        );

        // Vendor
        User::firstOrCreate(
            ['email' => 'vendor@logis.com'],
            [
                'name' => 'Vendor Express',
                'phone' => '083333333333',
                'password' => Hash::make('password'),
                'role' => 'vendor',
                'status' => 'active',
            ]
        );

        // Driver
        User::firstOrCreate(
            ['email' => 'driver@logis.com'],
            [
                'name' => 'Driver Andi',
                'phone' => '084444444444',
                'password' => Hash::make('password'),
                'role' => 'driver',
                'status' => 'active',
            ]
        );
    }
}
