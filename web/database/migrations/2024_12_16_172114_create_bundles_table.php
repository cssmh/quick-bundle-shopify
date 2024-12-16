<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBundlesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('bundles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->boolean('status');
            $table->string('heading');
            $table->string('visibility_type');
            $table->dateTime('start_date')->nullable();
            $table->dateTime('end_date')->nullable();
            $table->boolean('show_variant_option');
            $table->boolean('show_prices_per_item');
            $table->boolean('show_both_prices');
            $table->boolean('show_compare_at_price');
            $table->boolean('price_rounding');
            $table->boolean('skip_checkout');
            $table->string('design_id');
            $table->string('shop_handle');
            $table->timestamps();

            $table->foreign('shop_handle')->references('handle')->on('sessions');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('bundles');
    }
}
