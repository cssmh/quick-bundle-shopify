<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BundleBlocks extends Model
{
    use HasFactory;
    protected $fillable = [
        'quantity',
        'title',
        'subtitle',
        'price_type',
        'discounted_amount',
        'badge_text',
        'badge_style',
        'label',
        'image_path',
        'bundle_id',
    ];
}
