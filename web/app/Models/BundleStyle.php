<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BundleStyle extends Model
{
    use HasFactory;
    protected $fillable = [
        'corner_radius',
        'spacing',
        'bundle_id',
        'color',
        'font',
    ];

}
