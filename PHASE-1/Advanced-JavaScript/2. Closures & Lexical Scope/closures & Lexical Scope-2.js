/*
Mari kita buat sebuah simulasi kecil untuk mempraktekkan Closure 🧠.
Kita akan membuat sebuah fungsi "Bank" sederhana.
Tujuannya adalah agar saldo tidak bisa diubah-ubah secara sembarangan dari luar 
(misalnya tiba-tiba seseorang menulis saldo = 1000000000), melainkan harus melalui 
"petugas bank" atau fungsi yang sudah kita siapkan.
Simulasi: ATM Pribadi 🏦
*/

function buatATM(saldoAwal) {
  let saldo = saldoAwal; // Variabel ini "terkunci" di dalam closure 🔐

  return {
    cekSaldo: () => {
      return `Saldo Anda saat ini: Rp${saldo}`;
    },
    setorTunai: (jumlah) => {
      saldo = saldo + jumlah;
      return `Berhasil setor! ${jumlah}`;
    },
    tarikTunai: (jumlah) => {
      if (jumlah <= saldo) {
        saldo = saldo - jumlah; // Kita kurangi saldo aslinya di sini 📉
        return `Berhasil menarik tunai sebesar Rp${jumlah}. Sisa saldo: Rp${saldo}`;
      } else {
        return "Saldo tidak cukup! ❌";
      }
    }
  };
}

const atmSaya = buatATM(500000);
console.log(atmSaya.cekSaldo());

atmSaya.setorTunai(500000);
console.log(atmSaya.cekSaldo());

atmSaya.tarikTunai(750000);
console.log(atmSaya.cekSaldo());
