const express = require('express');
require('dotenv').config();

require('./config/db.config');

const authRoutes = require('./routes/auth.route');

const app = express();
app.use(express.json());

app.use('/api', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
