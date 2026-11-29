<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('comment_reactions', function (Blueprint $t) {
            $t->id();
            $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->foreignId('comment_id')->constrained()->cascadeOnDelete();
            $t->string('type', 10)->default('like');
            $t->unique(['user_id', 'comment_id']);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('comment_reactions');
    }
};