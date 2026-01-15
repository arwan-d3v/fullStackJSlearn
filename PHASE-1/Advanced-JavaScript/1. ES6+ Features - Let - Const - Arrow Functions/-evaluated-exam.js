/*
Saya akan memberikan satu tantangan "Refactor Code". 
Ada sebuah kode "gaya lama" yang berantakan, menggunakan var, penggabungan string yang manual, 
dan pengambilan data object yang sangat panjang. 
Tugasmu adalah mengubahnya menjadi Sintaks Modern (ES6+) menggunakan semua yang sudah kita pelajari: 
const/let, Arrow Functions, Template Literals, Destructuring, dan Spread Operator.
*/

// --- KODE LAMA (Ubah ini menjadi Modern) ---

/*
var informasiLama = {
  namaProduk: "Mechanical Keyboard",
  harga: 1500000,
  detail: {
    brand: "Keychron",
    tipe: "K2"
  }
};

function prosesData(data) {
  var nama = data.namaProduk;
  var brand = data.detail.brand;
  var tipe = data.detail.tipe;
  var diskon = 0.1; // 10%
  
  var hargaDiskon = data.harga - (data.harga * diskon);

  console.log("Produk: " + nama + " dari " + brand + " seri " + tipe);
  console.log("Harga setelah diskon: Rp" + hargaDiskon);
}

var stokTambahan = ["Switch Brown", "Keycaps PBT"];
// Ingin menggabungkan stok dasar dengan stok tambahan
var semuaStok = ["Unit Utama"].concat(stokTambahan);

prosesData(informasiLama);
console.log("Daftar stok: " + semuaStok);
*/

// --- MISI ---
/*
Misi Kamu: 🛠️
Ubah variabel menjadi const atau let.
Ubah fungsi prosesData menjadi Arrow Function.
Gunakan Destructuring untuk mengambil namaProduk, brand, dan tipe.
Gunakan Template Literals untuk pesan console.log.
Gunakan Spread Operator untuk membuat array semuaStok.
*/

// --- KODE MODERN (Refactored) ---

const informasiLama = {
  namaProduk: "Mechanical Keyboard",
  harga: 1500000,
  detail: {
    brand: "Keychron",
    tipe: "K2"
  }
};

//('Produk: ${namaProduk} + " dari " + brand + " seri " + tipe);

function prosesData (data){
  
  const { namaProduk, detail: { brand, tipe } } = informasiLama;
  const diskon = 0.1; // 10%
  const hargaDiskon = (harga, diskon) => (harga - (harga * diskon));

  console.log(`Produk: ${namaProduk} dari ${brand} seri ${tipe}`);
  console.log(`Harga produk setelah diskon: Rp :${hargaDiskon(data.harga, diskon)}`)
}

prosesData(informasiLama);

const stokTambahan = ["Switch Brown", "Keycaps PBT"];
const stokLama = [informasiLama.namaProduk];

// Ingin menggabungkan stok dasar dengan stok tambahan
const semuaStok = [...stokLama, ...stokTambahan];

console.log(`Daftar stok: ${semuaStok}`);

