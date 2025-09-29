const express = require("express"); // impor module express
const expressLayout = require("express-ejs-layouts"); // impor express-ejs-layouts

const app = express(); // buat express application
const port = 3000; // port yang akan digunakan

app.set('view engine', 'ejs')
app.use(expressLayout)
app.use(express.static("public"))

app.get("/", (req, res) => {
    res.render('index', {title: "Home", layout: "main"});
} )

app.get("/makanan", (req, res) => {
    res.render('makanan', {title: "Menu", layout: "main"});
} )

app.get("/Menu", (req, res) => {
    res.json({
        menu:[
        { id: 1, nama: "Nasi Kuning Tumpeng", kategori: "Makanan Utama"},
        { id: 2, nama: "Ayam Bakar Madu", kategori: "Makanan Utama"},
        { id: 3, nama: "Soto Ayam", kategori: "Makanan Utama"},
        { id: 4, nama: "Kolak Pisang", kategori: "Dessert"},
        { id: 5, nama: "Es Cendol", kategori: "Minuman"},
        { id: 6, nama: "Es Kacang", kategori: "Minuman"}
        ]
    })
})

app.listen(port, () => {
    console.log(`Server dapat diakses : http://localhost:${port}`);
})