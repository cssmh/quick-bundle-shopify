<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Session;
use App\Models\BundleTemplates;
use App\Models\BundleStyle;
use App\Models\BundleBlocks;

class Bundle extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'status',
        'heading',
        'visibility_type',
        'start_date',
        'end_date',
        'show_variant_option',
        'show_prices_per_item',
        'show_both_prices',
        'show_compare_at_price',
        'price_rounding',
        'skip_checkout',
        'design_id',
        'shop_handle',
    ];

    public function shop()
    {
        return $this->belongsTo(Session::class, 'shop_handle', 'handle');
    }

    public function designOption()
    {
        return $this->belongsTo(BundleTemplates::class, 'design_id');
    }

    public function bundleStyling()
    {
        return $this->hasOne(BundleStyle::class);
    }

    public function bundleBlocks()
    {
        return $this->hasMany(BundleBlocks::class);
    }
}
