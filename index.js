const bodyParser = require('body-parser');
const express = require('express');
app=express();
require('dotenv').config();
require('./models/db');
const cors = require('cors');
const authRouter = require('./routes/authrouter');
const pr = require('./routes/productsrout');

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

 app.use(bodyParser.json());
app.use(cors());

app.use('/auth', authRouter);
app.use('/products',pr); 


const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    });
