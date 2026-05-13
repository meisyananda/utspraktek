import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView,
  StatusBar,
  Alert 
} from 'react-native';

export default function App() {
  // --- [1. STATE MANAGEMENT] ---
  // Tetap pakai data awal sesuai instruksi soal UTS terbaru
  const [transaksi, setTransaksi] = useState([
    { id: '1', ket: 'Uang Saku', nominal: 100000, tipe: 'masuk' },
    { id: '2', ket: 'Beli Cilok', nominal: 10000, tipe: 'keluar' },
  ]);
  const [deskripsi, setDeskripsi] = useState('');
  const [nominal, setNominal] = useState('');

  // --- [2. LOGIKA HITUNG SALDO] ---
  // Menggunakan loop reduce tunggal dengan logic if-else sesuai clue soal
  const totalSaldo = transaksi.reduce((total, item) => {
    if (item.tipe === 'masuk') {
      return total + item.nominal;
    } else {
      return total - item.nominal;
    }
  }, 0);

  // --- [3. FUNGSI TAMBAH DATA] ---
  const handleTambahTransaksi = (tipeTransaksi) => {
    if (!deskripsi.trim() || !nominal.trim()) {
      Alert.alert('Gagal', 'Deskripsi dan Nominal tidak boleh kosong ya!');
      return;
    }

    const nominalAngka = parseInt(nominal);
    if (isNaN(nominalAngka) || nominalAngka <= 0) {
      Alert.alert('Gagal', 'Masukkan nominal angka yang valid!');
      return;
    }

    const transaksiBaru = {
      id: Date.now().toString(),
      ket: deskripsi,
      nominal: nominalAngka,
      tipe: tipeTransaksi,
    };

    setTransaksi([transaksiBaru, ...transaksi]);
    setDeskripsi('');
    setNominal('');
  };

  // Helper Format Mata Uang IDR
  const formatIDR = (angka) => {
    return 'Rp ' + angka.toLocaleString('id-ID');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      
      {/* HEADER: DASHBOARD SALDO MODERN */}
      <View style={styles.saldoCard}>
        <Text style={styles.saldoLabel}>TOTAL SALDO ANDA</Text>
        <Text style={[
          styles.saldoValue, 
          { color: totalSaldo >= 0 ? '#4cd137' : '#e84118' }
        ]}>
          {formatIDR(totalSaldo)}
        </Text>
      </View>

      {/* FORM INPUT: DESAIN MINIMALIS */}
      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Transaksi Baru</Text>
        
        <TextInput
          style={styles.inputInput}
          placeholder="Deskripsi Transaksi"
          placeholderTextColor="#718093"
          value={deskripsi}
          onChangeText={setDeskripsi}
        />
        
        <TextInput
          style={styles.inputInput}
          placeholder="Nominal (Rp)"
          placeholderTextColor="#718093"
          value={nominal}
          onChangeText={setNominal}
          keyboardType="numeric"
        />

        {/* TOMBOL AKSI: BERDAMPINGAN */}
        <View style={styles.actionButtonGroup}>
          <TouchableOpacity 
            style={[styles.actionBtn, styles.btnSuccess]} 
            onPress={() => handleTambahTransaksi('masuk')}
            activeOpacity={0.7}
          >
            <Text style={styles.btnText}>Pemasukan (+)</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.actionBtn, styles.btnDanger]} 
            onPress={() => handleTambahTransaksi('keluar')}
            activeOpacity={0.7}
          >
            <Text style={styles.btnText}>Pengeluaran (-)</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* LIST HISTORY: TAMPILAN ELEGAN */}
      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>Riwayat Finansial</Text>
        <FlatList
          data={transaksi}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.cardItem}>
              <View>
                <Text style={styles.cardKet}>{item.ket}</Text>
                <Text style={styles.cardSubTipe}>
                  {item.tipe === 'masuk' ? 'Income' : 'Expense'}
                </Text>
              </View>
              {/* LOGIKA WARNA UTS: JIKA MASUK HIJAU, JIKA KELUAR MERAH */}
              <Text style={[
                styles.cardNominal, 
                { color: item.tipe === 'masuk' ? '#4cd137' : '#e84118' }
              ]}>
                {item.tipe === 'masuk' ? '+' : '-'} {formatIDR(item.nominal)}
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

// --- [4. STYLING: THEME DARK MINIMALIS] ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Background utama hitam premium
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  saldoCard: {
    backgroundColor: '#1e1e1e',
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2f3640',
  },
  saldoLabel: {
    fontSize: 12,
    color: '#718093',
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  saldoValue: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  formContainer: {
    backgroundColor: '#1e1e1e',
    padding: 20,
    borderRadius: 16,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#2f3640',
  },
  formTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f5f6fa',
    marginBottom: 15,
  },
  inputInput: {
    backgroundColor: '#2f3640',
    color: '#f5f6fa',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 12,
  },
  actionButtonGroup: {
    flexDirection: 'row',
    marginTop: 5,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  btnSuccess: {
    backgroundColor: '#4cd137', // Hijau neon premium
  },
  btnDanger: {
    backgroundColor: '#e84118', // Merah neon premium
  },
  btnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  historySection: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f5f6fa',
    marginBottom: 15,
  },
  cardItem: {
    backgroundColor: '#1e1e1e',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2f3640',
  },
  cardKet: {
    fontSize: 16,
    color: '#f5f6fa',
    fontWeight: '600',
  },
  cardSubTipe: {
    fontSize: 12,
    color: '#718093',
    marginTop: 2,
  },
  cardNominal: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});