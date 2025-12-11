var mongoose = require("mongoose");
require('dotenv').config();

// Varsayılan URI (local/test için)
var dbURI = "mongodb+srv://gfbaris:gfbaris123@cluster0.end118b.mongodb.net/mekan32?appName=Cluster0";

// Vercel ortam değişkeni varsa onu kullan
if (process.env.MONGODB_URI) {
    dbURI = process.env.MONGODB_URI;
}

let isConnected = false; // Serverless için bağlantı kontrolü

async function connectDB() {
    if (isConnected) {
        return; // Bağlantı zaten açık
    }

    try {
        await mongoose.connect(dbURI);
        isConnected = mongoose.connection.readyState === 1;

        console.log("Mongoose " + dbURI + " adresindeki veritabanına bağlandı.");
    } catch (err) {
        console.log("Mongoose bağlantı hatası:", err);
    }
}

// Bağlantı olayları
mongoose.connection.on("error", function () {
    console.log("Mongoose bağlantı hatası.");
});

mongoose.connection.on("disconnected", function () {
    console.log("Mongoose bağlantısı kesildi.");
});

process.on("SIGINT", function () {
    mongoose.connection.close();
    console.log("Mongoose uygulama sonlandırma nedeniyle bağlantıyı kapattı.");
    process.exit(0);
});

// Şema dosyaların yine çalışsın
require("./venue");

// Fonksiyonu dışarı aktar (Vercel API’lerinde kullanmak için)
module.exports = connectDB;
