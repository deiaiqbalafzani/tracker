const fs = require('fs');
const path = require('path');


class SensorModel {
    static simpanKeLokal(latitude, longitude, fotoBase64, callback) {
        const timestamp = new Date().toISOString().replace(/:/g, '-');
        const namaFoto = `capture-${timestamp}.jpg`;
        const pathTujuanFoto = path.join(__dirname, '../penyimpanan_data', namaFoto);


        // Membersihkan string metadata format Base64 agar menyisakan data buffer murni
        const dataGambarMurni = fotoBase64.replace(/^data:image\/jpeg;base64,/, "");


        // 1. Tulis file foto fisik .jpg ke folder lokal
        fs.writeFile(pathTujuanFoto, dataGambarMurni, 'base64', (err) => {
            if (err) return callback(err);


            // 2. Tulis baris teks log baru berisi waktu, nama foto, dan koordinat GPS
            const dataBarisLog = `[${new Date().toLocaleString('id-ID')}] File: ${namaFoto} | Koordinat: ${latitude}, ${longitude}\n`;
            const pathTujuanLog = path.join(__dirname, '../penyimpanan_data/log_pengunjung.txt');


            fs.appendFile(pathTujuanLog, dataBarisLog, 'utf8', (errLog) => {
                if (errLog) return callback(errLog);
                callback(null, "Log akses berhasil tercatat di backend.");
            });
        });
    }
}


module.exports = SensorModel;