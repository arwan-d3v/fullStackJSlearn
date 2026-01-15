/*
Spread Operator (Menyebar)
Analogi: Seperti membuat salinan dokumen lalu menambahkan catatan baru di atasnya. 
Kamu menyebarkan isi dari benda lama ke benda baru.
*/


const fiturDasar = { ram: "8GB", cpu: "i5" };
const laptopGaming = { ...fiturDasar, gpu: "RTX 4060" };

// Hasil laptopGaming: { ram: "8GB", cpu: "i5", gpu: "RTX 4060" }
console.log(laptopGaming);



/*
Rest Operator (Mengumpulkan)
Analogi: Seperti keranjang sisa. Kamu mengambil beberapa barang spesifik, 
lalu sisanya kamu kumpulkan jadi satu dalam keranjang.
*/

const daftarBelanja = ["Apel", "Susu", "Roti", "Sabun", "Pasta Gigi"];

// Mengambil 2 item pertama, sisanya dimasukkan ke dalam 'lainnya'
const [item1, item2, ...lainnya] = daftarBelanja;

console.log(lainnya); // ["Roti", "Sabun", "Pasta Gigi"]
