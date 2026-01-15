//Destructuring Object

const user = {
  nama: "Arwan",
  peran: "Fullstack Developer",
  lokasi: "Indonesia"
};

// Cara Lama 👴
// const nama = user.nama;
// const peran = user.peran;

// Cara Modern (Destructuring) ✨
const { nama, peran } = user;

console.log(`Halo ${nama}, selamat datang sebagai ${peran}!`); //print object yang sudah di ambil


//Destructuring Array

const koordinat = [10, 20];

// Mengambil nilai index 0 dan 1
const [x, y] = koordinat; 

console.log(x); // 10
console.log(y); // 20