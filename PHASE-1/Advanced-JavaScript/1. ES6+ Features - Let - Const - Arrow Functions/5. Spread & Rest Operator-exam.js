/*
Misalkan kamu punya array angka: const angkaLama = [1, 2, 3];
Kamu ingin membuat array baru bernama angkaBaru yang isinya adalah semua angka dari angkaLama 
ditambah angka 4 dan 5 di belakangnya. Bagaimana kamu menggunakan Spread Operator untuk melakukan ini?
*/

const angkaLama = [1, 2, 3];


const angkaBaru = [...angkaLama, 4, 5];
console.log(angkaBaru); // Output: [1, 2, 3, 4, 5]