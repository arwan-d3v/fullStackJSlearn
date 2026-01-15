/*
Analogi: Pesulap dan Kotak Rahasia 🎩 Bayangkan sebuah fungsi adalah seorang pesulap. 
Lexical Scope adalah panggung tempat pesulap berdiri; dia bisa melihat benda-benda yang ada di panggung 
(variabel di luar fungsi). 

Closure adalah kemampuan pesulap untuk turun dari panggung tapi tetap membawa "kotak rahasia" 
berisi benda-benda dari panggung tadi, meskipun panggungnya sudah dibongkar.
Dalam kode, Closure terjadi ketika sebuah fungsi "mengingat" lingkungan (variabel) di mana ia dibuat,
bahkan setelah fungsi luarnya selesai dijalankan.
*/

function buatPenyapa(sapaan) {
  // Fungsi di dalam (inner function)
  return (nama) => {
    console.log(`${sapaan}, ${nama}!`);
  };
}

const sapaHalo = buatPenyapa("Halo");
sapaHalo("Arwan"); // Output: "Halo, Arwan!"

const sapaHai = buatPenyapa("Hai");
sapaHai("Budi"); // Output: "Hai, Budi!"


function buatCounter() {
  let hitungan = 0; // Variabel ini "tersembunyi" di dalam scope

  return () => {
    hitungan++;
    console.log(`Hitungan saat ini: ${hitungan}`);
  };
}

const tambah = buatCounter();
tambah(); // Hitungan saat ini: 1
tambah(); // Hitungan saat ini: 2