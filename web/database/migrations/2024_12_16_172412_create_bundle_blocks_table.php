<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBundleBlocksTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('bundle_blocks', function (Blueprint $table) {
            $table->id();
            $table->integer('quantity');
            $table->string('title');
            $table->string('subtitle');
            $table->string('price_type');
            $table->string('discounted_amount');
            $table->string('badge_text')->nullable();
            $table->string('badge_style')->nullable();
            $table->string('label')->nullable();
            $table->string('image_path')->nullable();
            $table->unsignedBigInteger('bundle_id');

            // Foreign key
            $table->foreign('bundle_id')->references('id')->on('bundles');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('bundle_blocks');
    }
}
