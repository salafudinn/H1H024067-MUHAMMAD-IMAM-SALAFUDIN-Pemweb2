package config

import (
	"log"

	"golang.org/x/crypto/bcrypt"
	"latihan-fiber/internal/model"
)

func Migrasi() {
	err := DB.AutoMigrate(
		&model.ProgramStudi{},
		&model.Mahasiswa{},
		&model.Pengguna{},
		&model.Matakuliah{},
		&model.TokenBlacklist{},
	)
	if err != nil {
		log.Fatal("Gagal menjalankan migrasi: ", err)
	}
	log.Println("Migrasi selesai")
}

func DataAwal() {
	var jumlah int64
	DB.Model(&model.ProgramStudi{}).Count(&jumlah)
	if jumlah == 0 {
		daftar := []model.ProgramStudi{
			{Kode: "TK", Nama: "Teknik Komputer", Jenjang: "S1"},
			{Kode: "IF", Nama: "Informatika", Jenjang: "S1"},
			{Kode: "TE", Nama: "Teknik Elektro", Jenjang: "S1"},
		}
		DB.Create(&daftar)
		log.Println("Data awal program studi dibuat")
	}

	var jumlahMhs int64
	DB.Model(&model.Mahasiswa{}).Count(&jumlahMhs)
	if jumlahMhs <= 2 {
		sampel := []model.Mahasiswa{
			{ProgramStudiID: 1, Nim: "H1A125001", Nama: "Eko Saputra", Email: "eko.saputra@example.com", Angkatan: 2025, Ipk: 3.55, Aktif: true},
			{ProgramStudiID: 1, Nim: "H1A125002", Nama: "Siti Rahma", Email: "siti.rahma@example.com", Angkatan: 2025, Ipk: 3.90, Aktif: true},
			{ProgramStudiID: 1, Nim: "H1A125003", Nama: "Budi Santoso", Email: "budi.santoso@example.com", Angkatan: 2025, Ipk: 3.42, Aktif: true},
			{ProgramStudiID: 2, Nim: "H1A125004", Nama: "Dewi Lestari", Email: "dewi.lestari@example.com", Angkatan: 2024, Ipk: 3.78, Aktif: true},
			{ProgramStudiID: 2, Nim: "H1A125005", Nama: "Rizky Pratama", Email: "rizky.pratama@example.com", Angkatan: 2024, Ipk: 3.25, Aktif: true},
			{ProgramStudiID: 3, Nim: "H1A125006", Nama: "Nadia Putri", Email: "nadia.putri@example.com", Angkatan: 2023, Ipk: 3.84, Aktif: true},
			{ProgramStudiID: 1, Nim: "H1A125007", Nama: "Fajar Nugroho", Email: "fajar.nugroho@example.com", Angkatan: 2025, Ipk: 3.61, Aktif: true},
			{ProgramStudiID: 2, Nim: "H1A125008", Nama: "Ayu Wulandari", Email: "ayu.wulandari@example.com", Angkatan: 2024, Ipk: 3.92, Aktif: true},
			{ProgramStudiID: 3, Nim: "H1A125009", Nama: "Dimas Aditya", Email: "dimas.aditya@example.com", Angkatan: 2023, Ipk: 3.18, Aktif: true},
			{ProgramStudiID: 1, Nim: "H1A125010", Nama: "Gita Permata", Email: "gita.permata@example.com", Angkatan: 2025, Ipk: 3.70, Aktif: true},
			{ProgramStudiID: 2, Nim: "H1A125011", Nama: "Hendra Wijaya", Email: "hendra.wijaya@example.com", Angkatan: 2024, Ipk: 3.48, Aktif: true},
			{ProgramStudiID: 3, Nim: "H1A125012", Nama: "Intan Sari", Email: "intan.sari@example.com", Angkatan: 2025, Ipk: 3.81, Aktif: true},
			{ProgramStudiID: 1, Nim: "H1A125013", Nama: "Joko Susilo", Email: "joko.susilo@example.com", Angkatan: 2023, Ipk: 3.35, Aktif: true},
			{ProgramStudiID: 2, Nim: "H1A125014", Nama: "Kartika Sari", Email: "kartika.sari@example.com", Angkatan: 2024, Ipk: 3.67, Aktif: true},
			{ProgramStudiID: 1, Nim: "H1A125015", Nama: "Luthfi Hakim", Email: "luthfi.hakim@example.com", Angkatan: 2025, Ipk: 3.74, Aktif: true},
		}
		for _, m := range sampel {
			DB.Where(model.Mahasiswa{Nim: m.Nim}).FirstOrCreate(&m)
		}
		log.Println("Data awal mahasiswa dibuat")
	}

	var jumlahAdmin int64
	DB.Model(&model.Pengguna{}).Where("email = ?", "admin@example.com").Count(&jumlahAdmin)
	if jumlahAdmin == 0 {
		hash, err := bcrypt.GenerateFromPassword([]byte("admin12345"), bcrypt.DefaultCost)
		if err == nil {
			DB.Create(&model.Pengguna{
				Nama:      "Admin",
				Email:     "admin@example.com",
				KataSandi: string(hash),
				Peran:     "admin",
			})
			log.Println("Akun admin awal dibuat (admin@example.com)")
		}
	}
}

