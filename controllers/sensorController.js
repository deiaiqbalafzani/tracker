const path = require('path');
const sensorModel = require('../models/sensorModel');


class SensorController {
    // Mengembalikan halaman tampilan verifikasi dokumen (GET)
    static tampilkanHalamanUtama(req, res) {
        res.sendFile(path.join(__dirname, '../views/index.html'));
    }


    // Mengambil payload koordinat + foto dari browser lalu meneruskannya ke Model (POST)
    static prosesDataSensor(req, res) {
        const { latitude, longitude, foto } = req.body;


        if (!latitude || !longitude || !foto) {
            return res.status(400).json({ success: false, message: "Data tidak lengkap." });
        }


        // Jalankan perintah simpan pada layer Model
        sensorModel.simpanKeLokal(latitude, longitude, foto, (err, pesanSukses) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: "Gagal menulis file ke server." });
            }
            res.json({ success: true, message: pesanSukses });
        });
    }
}


module.exports = SensorController;