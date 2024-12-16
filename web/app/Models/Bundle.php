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
