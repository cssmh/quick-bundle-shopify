<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBundleStylesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('bundle_styles', function (Blueprint $table) {
            $table->id();
            $table->integer('corner_radius');
            $table->integer('spacing');
            $table->unsignedBigInteger('bundle_id')->unique();
            $table->json('color');
            $table->json('font');
            $table->timestamps();
            $table->foreign('bundle_id')->references('id')->on('bundles');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('bundle_styles');
    }
}
