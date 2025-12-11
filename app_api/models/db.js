var mongoose=require("mongoose");
require('dotenv').config();
var dbURI = "mongodb+srv://gfbaris:gfbaris123@cluster0.end118b.mongodb.net/mekan32?appName=Cluster0";

if (process.env.MONGODB_URI) {
    dbURI = process.env.MONGODB_URI;
}

mongoose.connect(dbURI);
mongoose.connection.on("connected",function(){
    console.log("Mongoose "+dbURI+" adresindeki veritabanına bağlandı.");
});
mongoose.connection.on("error",function(){
    console.log("Mongoose bağlantı hatası.");
});
mongoose.connection.on("disconnected",function(){
    console.log("Mongoose bağlantısı kesildi.");
});
process.on("SIGINT",function(){
    mongoose.connection.close();
    console.log("Mongoose uygulama sonlandırma nedeniyle bağlantıyı kapattı.");
    process.exit(0);
});
require("./venue");