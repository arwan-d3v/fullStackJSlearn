const buku = {
  judul: "Belajar Next.js",
  penulis: "Budi",
  tahun: 2024
};


/*
Jika kamu ingin mengambil judul dan tahun 
dari objek buku tersebut dalam satu baris menggunakan Destructuring, 
bagaimana kodenya?
*/

const { judul, tahun } = buku;
const infoBuku = `Judul: ${judul}, Tahun: ${tahun}`;

console.log(infoBuku);