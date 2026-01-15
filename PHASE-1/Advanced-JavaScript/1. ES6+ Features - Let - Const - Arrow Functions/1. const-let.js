// 1. Menggunakan const untuk data yang tetap (Brankas 🔒)
const NAMA_TOKO = "Pustaka Pintar";
const PAJAK = 0.1; // Pajak 10% biasanya tetap

// 2. Menggunakan let untuk data yang berubah (Kotak Kardus 📦)
let stokBuku = 50;
let statusToko = "Buka";

console.log(stokBuku);
console.log(statusToko);

// --- Simulasi Transaksi ---
stokBuku = stokBuku - 1; // Berhasil: Stok berkurang menjadi 49 ✅
statusToko = "Tutup";    // Berhasil: Status berubah ✅

console.log(stokBuku);
console.log(statusToko);

// nama pegguna harus pakai const kalau tetap, tapi jika dia diubah usernya harus pakai let
// total jarak harus pakai let, karena jarak bisa berubah-ubah
// tanggal lahir user harus pakai const, karena tidak bisa diubah
// kecepatan lari harus pakai let karena bisa berubah-ubah saat lari