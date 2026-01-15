/*
Mengapa Closure Sangat Penting? 🛠️
Tanpa closure, setiap kali kita memanggil fungsi, semua variabel di dalamnya akan 
"dihapus" dari memori setelah fungsi selesai. Tapi dengan closure, 
JavaScript berkata: "Tunggu, fungsi ini masih butuh variabel saldo, jadi jangan dihapus dulu!"

Tantangan Terakhir: "Pencatat Pesan" 📝
Mari kita uji apakah kamu bisa membuat closure dari nol tanpa kerangka kode.

Misi: Buatlah fungsi bernama buatPencatat yang menerima satu parameter namaAdmin. 
Fungsi ini harus mengembalikan sebuah fungsi lain yang menerima pesan.
*/


// 1. Ini adalah fungsi utama (Outer Function)
const buatPencatat = (namaAdmin) => {
  
  return (pesan) => {
    infoSistem = (`[${namaAdmin}]: ${pesan}`);
    return infoSistem;
  };
};

// Cara menggunakannya nanti:
const logger = buatPencatat("Arwan");
console.log(logger("Sistem dimulai")); 

