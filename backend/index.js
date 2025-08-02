const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const http = require('http');
const { error } = require("console");
const bodyParser = require('body-parser');
const mysql = require('mysql');
require('dotenv').config({ path: '../.env/' });
const PORT = 8000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));
app.use(bodyParser.json());

app.listen(8000, () => {
    console.log("Server berjalan...")
})

// app.get('/', (req,res) => {
//     res.send('Project backend portofolio');
// });

// mengirim form input ke database
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect(err => {
    if (err) console.log(`DB Connect Error: ${err}`);
    else console.log("Terhubung ke database.");
});

// tidak bisa diganti dinamis dengan email milik pengunjung
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_SENDER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// menerima data form kontak
app.post("/kontak", (req,res) => {
    // ambil data dari body 
    const { nama, email, pesan } = req.body;

    // mengirim ke database
    const query = 'INSERT INTO messages (Nama, Email, Pesan) VALUES (?, ?, ?)';

    db.query(query, [nama, email, pesan], (err, result) => {
        if (err) {
            console.log("DB Error:", err);
            return res.status(500).json({ message: "Gagal menyimpan pesan ke DB"});
        }
        // res.send('<h3>Pesan Dikirim</h3><a href="/">kembali</a>');
    });

    // tampilan pesan pada gmail
    const mailOptions = {
        from: process.env.EMAIL_SENDER,
        to: 'wimbuhagusalim@gmail.com',
        subject: 'Sending Email using Nodejs',
        text: `Nama: ${nama}\nEmail: ${email}\nPesan:\n${pesan}`
    };

    transporter.sendMail(mailOptions, (err, info) => {
        if (err) {
            console.log("Email Error:", err);
            return res.status(500).json({ message: "Gagal mengirim email."});
        }
        console.log('Email sent: ' + info.response);
        res.status(200).json({message: "Pesan anda telah diterima oleh server"});
    }); 
    
    console.log("Pesan baru diterima.");
    console.log(`Nama: ${nama}`);
    console.log(`Email: ${email}`);
    console.log(`Pesan: ${pesan}`);
    console.log("---------------");

});

// module.exports = router;
console.log("server running on http://localhost:8000");