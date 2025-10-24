<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Order extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'order_number',
        'shipper_id',
        'vendor_id',
        'driver_id',
        'pickup_address_id',
        'delivery_address',
        'delivery_latitude',
        'delivery_longitude',
        'package_weight',
        'package_dimensions',
        'package_type',
        'status',
        'total_price',
        'payment_status',
        'pickup_scheduled_at',
    ];

    public function shipper()
    {
        return $this->belongsTo(Shipper::class);
    }

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }

    public function driver()
    {
        return $this->belongsTo(Driver::class);
    }

    public function address()
    {
        return $this->belongsTo(Address::class, 'pickup_address_id');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }

    public function tracks()
    {
        return $this->hasMany(OrderTrack::class);
    }
}
