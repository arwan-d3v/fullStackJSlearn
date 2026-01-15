const prefix = "LOG";

const buatPencatat = (namaAdmin) => {
  return (pesan) => {
    // Kita ingin hasilnya: "LOG - [Arwan]: Sistem dimulai"
    return `${prefix} - [${namaAdmin}]: ${pesan}`;
  };
};

const logger = buatPencatat("Arwan");
console.log(logger("Sistem dimulai"));

/*
Pertanyaan untukmu: 💡 Di dalam fungsi paling dalam (tempat return), dia mengambil data dari tiga tempat berbeda:

pesan

namaAdmin

prefix

Manakah di antara ketiga variabel tersebut yang diambil dari Global Scope (lingkungan paling luar)? 
Dan manakah yang merupakan Closure?
*/

//prefix meruapakan global scoper
//pesan dan namaAdmin closure