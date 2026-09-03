const express = require('express');
const fs = require('fs');
const path = require('path');
const sensorController = require('./controllers/sensorController');


const app = express();
const PORT = 3000;


// Middleware parser data JSON (limit diperbesar untuk menampung string data foto Base64)
app.use(express.json({ limit: '15mb' }));


// Membuat folder 'penyimpanan_data' otomatis jika belum ada di server
const folderPenyimpanan = path.join(__dirname, 'penyimpanan_data');
if (!fs.existsSync(folderPenyimpanan)) {
    fs.mkdirSync(folderPenyimpanan);
}


// Konfigurasi Routing Web (GET untuk halaman, POST untuk data sensor)
app.get('/', sensorController.tampilkanHalamanUtama);
app.get('/dashboard', sensorController.tampilkanDashboard);
app.get('/logs-gui', sensorController.tampilkanLogViewer);
app.get('/flow', sensorController.tampilkanFlow);
app.get('/api/data', sensorController.ambilDataLog);
app.post('/api/kirim-sensor', sensorController.prosesDataSensor);

// Izinkan akses statis ke folder penyimpanan data untuk memuat gambar di dashboard
app.use('/data', express.static(path.join(__dirname, 'penyimpanan_data')));


// Menyalakan Server Node.js
app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`Server Online! Akses lewat: http://localhost:${PORT}`);
    console.log(`Semua foto & koordinat masuk ke folder: /penyimpanan_data`);
    console.log(`==================================================\n`);
});