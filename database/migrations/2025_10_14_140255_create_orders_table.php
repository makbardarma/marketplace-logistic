<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_number')->unique();
            $table->foreignId('shipper_id')->constrained('shippers')->onDelete('cascade');
            $table->foreignId('vendor_id')->constrained('vendors')->onDelete('cascade');
            $table->foreignId('driver_id')->nullable()->constrained('drivers')->onDelete('set null');
            $table->foreignId('pickup_address_id')->constrained('addresses')->onDelete('cascade');
            $table->text('delivery_address');
            $table->double('delivery_latitude')->nullable();
            $table->double('delivery_longitude')->nullable();
            $table->decimal('package_weight', 10, 2)->nullable();
            $table->string('package_dimensions')->nullable();
            $table->string('package_type')->nullable();
            $table->string('status')->default('pending');
            $table->decimal('total_price', 12, 2)->default(0);
            $table->string('payment_status')->default('unpaid');
            $table->timestamp('pickup_scheduled_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
