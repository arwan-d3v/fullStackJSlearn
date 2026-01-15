/*
Bayangkan kamu ingin membuat pesan konfirmasi pesanan untuk aplikasi toko. 
Kamu punya variabel: const item = "Kopi"; const harga = 20000;

Bagaimana cara menulis kalimat: "Pesanan Kopi seharga 20000 sedang diproses" menggunakan Template Literals?
*/

const item = "Kopi";
const harga = 20000;

const info = `Pesanan ${item} seharga ${harga} sedang diproses`;

console.log(info);

