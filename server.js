const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Database connection
const db = mysql.createConnection({
  host: 'maglev.proxy.rlwy.net',
  user: 'root',
  password: 'SDvATnUgPkTSOwcqqdQEQHxYTCBovJSg',
  database: 'railway',
  port: 26470
});

db.connect((err) => {
  if (err) {
    console.log('DB Error:', err);
  } else {
    console.log('MySQL Connected ✅');
  }
});

// Home route (test)
app.get('/', (req, res) => {
  res.send('Server chal raha hai 🚀');
});

// Signup API
app.post('/signup', (req, res) => {
  const { name, mobile, password } = req.body;

  console.log("Data aaya:", name, mobile, password);

  const sql = "INSERT INTO users (name, mobile, password) VALUES (?, ?, ?)";

  db.query(sql, [name, mobile, password], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err); // 🔥 important
      res.send("Error in DB");
    } else {
      console.log("User inserted");
      res.send("User Registered ✅");
    }
  });
});

// Login API
app.post('/login', (req, res) => {
  const { mobile, password } = req.body;

  const sql = "SELECT * FROM users WHERE mobile=? AND password=?";

  db.query(sql, [mobile, password], (err, result) => {
    if (result.length > 0) {
      res.json({ status: "success", user: result[0] });
    } else {
      res.json({ status: "fail" });
    }
  });
});
// Server start
app.listen(5000, () => {
  console.log('Server running on port 5000');
});



// PDF Download API
const PDFDocument = require('pdfkit');

// PDF Download API
app.get('/download/:id', (req, res) => {
  const userId = req.params.id;

  const sql = "SELECT * FROM users WHERE id=?";

  db.query(sql, [userId], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.send("Database error");
    }

    if (result.length === 0) {
      return res.send("User not found");
    }

    let user = result[0];

    const doc = new PDFDocument();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=receipt.pdf');

    doc.pipe(res);

    // 🕒 Date
    let date = new Date().toLocaleString();

    doc.fontSize(20).text("Har Ghar Jal Receipt", { align: 'center' });
    doc.moveDown();

    doc.fontSize(14).text("Name: " + user.name);
    doc.text("Mobile: " + user.mobile);
    doc.text("Amount: ₹100");
    doc.text("Date: " + date);
    doc.text("Status: Paid ✅");

    doc.end();
  });
});
