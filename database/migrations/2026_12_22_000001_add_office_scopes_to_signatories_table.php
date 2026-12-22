<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Per-document opt-in for printing the office head's office line in the
     * signatory block. A null value is the legacy fallback: the office line
     * is shown for scopes that have titles for that head.
     */
    public function up(): void
    {
        Schema::table('signatories', function (Blueprint $table) {
            $table->json('office_scopes')->nullable()->after('title');
        });
    }

    public function down(): void
    {
        Schema::table('signatories', function (Blueprint $table) {
            $table->dropColumn('office_scopes');
        });
    }
};
