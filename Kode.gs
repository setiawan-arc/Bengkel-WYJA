
// Menampilkan halaman utama index.html
function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('Booking Servis - Bengkel WYJA')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}


// Memasukkan isi file HTML lain, yaitu style.html
function include(namaFile) {
  return HtmlService.createHtmlOutputFromFile(namaFile).getContent();
}


// Menyimpan data formulir ke Google Sheets
function simpanPesanan(data) {

  // Mengambil dan membersihkan data dari formulir
  var pengisi = String(data.pengisi || '').trim();
  var nama = String(data.nama || '').trim();
  var whatsapp = String(data.whatsapp || '').trim();
  var motor = String(data.motor || '').trim();
  var tanggal = String(data.tanggal || '').trim();
  var layanan = String(data.layanan || '').trim();
  var keluhan = String(data.keluhan || '').trim();


  // Validasi: memastikan semua field sudah diisi
  if (!pengisi || !nama || !whatsapp || !motor ||
      !tanggal || !layanan || !keluhan) {
    throw new Error('Semua field formulir wajib diisi.');
  }


  // Validasi: memastikan status pengisi sesuai pilihan
  if (
    pengisi !== 'Pelanggan (Booking Online)' &&
    pengisi !== 'Mekanik (Input di Bengkel)'
  ) {
    throw new Error('Status pengisi tidak valid.');
  }


  // Validasi: nomor WhatsApp harus 10-13 digit dan diawali 08 atau 62
  var polaWhatsApp = /^(08|62)[0-9]{8,11}$/;

  if (!polaWhatsApp.test(whatsapp)) {
    throw new Error(
      'Nomor WhatsApp harus 10-13 digit angka dan diawali 08 atau 62.'
    );
  }


  // Validasi: tanggal servis harus menggunakan format tanggal yang benar
  var polaTanggal = /^\d{4}-\d{2}-\d{2}$/;

  if (!polaTanggal.test(tanggal)) {
    throw new Error('Format tanggal servis tidak valid.');
  }

  // Memastikan tanggal benar-benar ada di kalender
  var bagianTanggal = tanggal.split('-');
  var tahun = Number(bagianTanggal[0]);
  var bulan = Number(bagianTanggal[1]);
  var hari = Number(bagianTanggal[2]);

  var tanggalServis = new Date(tahun, bulan - 1, hari);

  if (
    tanggalServis.getFullYear() !== tahun ||
    tanggalServis.getMonth() !== bulan - 1 ||
    tanggalServis.getDate() !== hari
  ) {
    throw new Error('Tanggal servis tidak valid.');
  }

  // Membandingkan tanggal servis dengan tanggal hari ini
  var zonaWaktu = Session.getScriptTimeZone();
  var hariIni = Utilities.formatDate(
    new Date(),
    zonaWaktu,
    'yyyy-MM-dd'
  );

  if (tanggal < hariIni) {
    throw new Error('Tanggal servis tidak boleh berada di masa lalu.');
  }


  // Validasi: memastikan jenis layanan sesuai pilihan
  var daftarLayanan = [
    'Servis Ringan & Ganti Oli',
    'Servis Besar / Tune Up',
    'Perbaikan Rem / Kaki-kaki',
    'Perbaikan Kelistrikan',
    'Pengecekan Keluhan Khusus'
  ];

  if (daftarLayanan.indexOf(layanan) === -1) {
    throw new Error('Jenis layanan servis tidak valid.');
  }


  // Validasi: detail keluhan minimal 10 karakter
  if (keluhan.length < 10) {
    throw new Error('Detail keluhan motor minimal 10 karakter.');
  }


 // Membuka Spreadsheet berdasarkan ID
var spreadsheet = SpreadsheetApp.openById('15yJdi9yA0KXiO2TcEpW-8n2IXPtf4WprKqlsBfB99Is');

// Mengambil tab Pesanan
var sheet = spreadsheet.getSheetByName('Form Responses 1');
  // Memastikan tab Pesanan tersedia
  if (!sheet) {
    throw new Error('Sheet dengan nama Pesanan tidak ditemukan.');
  }


  // Menyimpan data baru dengan timestamp otomatis
  sheet.appendRow([
    new Date(),
    pengisi,
    nama,
    "'" + whatsapp,
    motor,
    tanggal,
    layanan,
    keluhan
  ]);


  // Mengembalikan pesan sukses ke halaman index.html
  return 'Data servis berhasil disimpan! Terima kasih, ' +
         nama + '. Data motor ' + motor +
         ' berhasil dicatat oleh Bengkel WYJA.';
}
