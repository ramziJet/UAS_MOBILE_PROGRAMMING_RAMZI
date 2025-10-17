const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');

// Dummy user credentials
const users = {
    "user1@gmail.com": "password1",
    "user2@gmail.com": "password2",
};

// Enriched user data (with detail)
const user = [
    {
        id: 0,
        name: "Faris",
        age: 25,
        email: "user1@gmail.com",
        address: "Cimone",
        createdAt: "11-Jan-2022"
    },
    {
        id: 1,
        name: "Rahmat",
        age: 30,
        email: "user2@gmail.com",
        address: "Panongan",
        createdAt: "27-Jan-2022"
    }
];

// Enriched product data (with detail)
const product = [
    {
        id: 0,
        name: "Beras",
        brand: "Rojo Lele",
        price: 150000,
        stock: 10,
        description: "Beras pulen pandan wangi",
        createdAt: "30-Sep-2025"
    },
    {
        id: 1,
        name: "Minyak",
        brand: "Sania",
        price: 35000,
        stock: 5,
        description: "Minyak murni tanpa curah",
        createdAt: "29-Sep-2025"
    }
];

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Login endpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const userPassword = users[email];

    if (userPassword === password) {
        return res.status(200).json({
            token: generateSecureRandomString(100),
            user,
            product
        });
    }

    res.status(401).json({ message: "Email atau password anda salah" });
});

// Get user detail by ID (index)
app.get('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id < 0 || id >= user.length) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user[id]);
});

// Get product detail by ID (index)
app.get('/product/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id < 0 || id >= product.length) {
        return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product[id]);
});

// Start server
app.listen(port, () => {
    console.log(`Express app listening at http://localhost:${port}`);
});

// Token generator
function generateSecureRandomString(length) {
    return crypto.randomBytes(Math.ceil(length / 2))
        .toString('hex')
        .slice(0, length);
}
