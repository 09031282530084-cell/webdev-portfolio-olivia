//Soal 1 Pemrograman, Soal Logika (kode rahasia GDGoC UNSRI)

#include <iostream>
#include <string>
#include <vector>
using namespace std;

//menghitung berapa kali sebuah huruf muncul di dalam string

int hitungHuruf(const string &s, char huruf) {
    int jumlah = 0;
    for (char c : s) {
        if (c == huruf) jumlah++;
    }
    return jumlah;
}

//mengembalikan true kalau string adalah kode yang valid

bool cekKode(const string &s) {
    // syarat pertama, jumlah G harus sama dengan jumlah C
    if (hitungHuruf(s, 'G') != hitungHuruf(s, 'C')) return false;

    // syarat kedua, tidak boleh ada potongan "DGD"
    if (s.find("DGD") != string::npos) return false;

    return true;
}

//membaca semua kasus uji dari input

vector<string> bacaInput() {
    int t;
    cin >> t; // jumlah kasus uji

    vector<string> daftar(t);
    for (int i = 0; i < t; i++) {
        cin >> daftar[i];
    }
    return daftar;
}

//mencetak hasil setiap kasus uji, satu baris untuk satu kasus

void cetakHasil(const vector<string> &daftar) {
    for (const string &s : daftar) {
        if (cekKode(s)) cout << "VALID\n";
        else cout << "TIDAK VALID\n";
    }
}

int main() {

    //semua input dibaca dulu, baru hasilnya dicetak sekaligus

    vector<string> daftar = bacaInput();
    cetakHasil(daftar);
    return 0;
}
