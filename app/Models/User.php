<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'password',
        'profile_photo_url',
        'role',
        'status',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    // === Relationships ===
    public function shipper()
    {
        return $this->hasOne(Shipper::class);
    }

    public function vendor()
    {
        return $this->hasOne(Vendor::class);
    }

    public function driver()
    {
        return $this->hasOne(Driver::class);
    }

    public function addresses()
    {
        return $this->hasMany(Address::class);
    }
}
