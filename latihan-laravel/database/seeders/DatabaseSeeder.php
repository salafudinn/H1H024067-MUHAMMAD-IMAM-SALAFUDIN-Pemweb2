<?php

namespace Database\Seeders;
use App\Models\Matakuliah;
use App\Models\Mahasiswa;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
{
    $this->call([
        ProgramStudiSeeder::class,
        MatakuliahSeeder::class,
    ]);

    User::firstOrCreate(
        ['email' => 'admin@example.com'],
        [
            'name' => 'Admin',
            'password' => bcrypt('admin12345'),
            'peran' => 'admin',
        ]
    );

    if (function_exists('fake')) {
        Mahasiswa::factory()->count(30)->create();
    } else {
        $sampel = [
            ['H1A125001', 'Eko Saputra', 'eko.saputra@example.com', 2025, 3.55, 1],
            ['H1A125002', 'Siti Rahma', 'siti.rahma@example.com', 2025, 3.90, 1],
            ['H1A125003', 'Budi Santoso', 'budi.santoso@example.com', 2025, 3.42, 1],
            ['H1A125004', 'Dewi Lestari', 'dewi.lestari@example.com', 2024, 3.78, 2],
            ['H1A125005', 'Rizky Pratama', 'rizky.pratama@example.com', 2024, 3.25, 2],
            ['H1A125006', 'Nadia Putri', 'nadia.putri@example.com', 2023, 3.84, 3],
            ['H1A125007', 'Fajar Nugroho', 'fajar.nugroho@example.com', 2025, 3.61, 1],
            ['H1A125008', 'Ayu Wulandari', 'ayu.wulandari@example.com', 2024, 3.92, 2],
            ['H1H024067', 'Muhammad Imam Salafudin', 'imam.salafudin@example.com', 2024, 3.95, 1],
            ['H1A125010', 'Gita Permata', 'gita.permata@example.com', 2025, 3.70, 1],
        ];
        foreach ($sampel as $m) {
            Mahasiswa::firstOrCreate(
                ['nim' => $m[0]],
                [
                    'nama' => $m[1],
                    'email' => $m[2],
                    'angkatan' => $m[3],
                    'ipk' => $m[4],
                    'program_studi_id' => $m[5],
                ]
            );
        }
    }

    // Attach courses to some students as an example for the pivot table
    $mahasiswa = Mahasiswa::first();
    if ($mahasiswa) {
        $matakuliahs = Matakuliah::take(3)->get();
        foreach ($matakuliahs as $mk) {
            $mahasiswa->matakuliah()->attach($mk->id, ['nilai' => rand(70, 100) + rand(0, 99) / 100]);
        }
    }
}
    
}
