// // 1. Load env vars at the VERY top
// const dotenv = require('dotenv');
// dotenv.config();

// const express = require('express');
// const cors = require('cors');
// const path = require('path'); 


// const { sequelize } = require('./models');
// const authRoutes = require('./routes/authRoutes');
// const productRoutes = require('./routes/productRoutes');
// const cartRoutes = require('./routes/cartRoutes');
// const orderRoutes = require('./routes/orderRoutes');
// const adminRoutes = require('./routes/adminRoutes');
// const wishlistRoutes = require('./routes/wishlistRoutes');
// const addressRoutes = require('./routes/addressRoutes');
// const uploadRoutes = require('./routes/uploadRoutes');
// const brandRoutes = require("./routes/brandRoutes");

// const app = express();

// // 3. CORS Configuration (Handles Preflight)
// const corsOptions = {
//   origin: [
//     "http://localhost:5173",
//     "https://e-shopco.vercel.app"
//   ],
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"]
// };

// app.use(cors(corsOptions));

// // Body parser
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // Mount routes
// app.use('/api/auth', authRoutes);
// app.use('/api/products', productRoutes);
// app.use('/api/cart', cartRoutes);
// app.use('/api/orders', orderRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api/wishlist', wishlistRoutes);
// app.use('/api/addresses', addressRoutes);
// app.use('/api', uploadRoutes);
// app.use("/api/brands", brandRoutes);

// // Root route
// app.get('/', (req, res) => {
//   res.json({ message: 'E-commerce API is running...' });
// });

// // Error handler
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ success: false, message: 'Something went wrong!' });
// });

// const PORT = process.env.PORT || 5000;

// // Sync database and start server
// const startServer = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log('Database connected successfully');
    
//     // 4. Changed to alter: false for Neon serverless DB
//     await sequelize.sync({ alter: false });
//     console.log('Models synchronized');
    
//     // 5. Bind to 0.0.0.0 for Render
//     app.listen(PORT, '0.0.0.0', () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (error) {
//     console.error('Unable to start server:', error);
//   }
// };

// startServer();


// module.exports = app;




// 1. Load env vars at the VERY top
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const { sequelize } = require('./models');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const addressRoutes = require('./routes/addressRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const brandRoutes = require('./routes/brandRoutes');

const app = express();

// 3. CORS Configuration (Handles Preflight)
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'https://e-shopco.vercel.app'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Mount routes
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);
app.use('/orders', orderRoutes);
app.use('/admin', adminRoutes);
app.use('/wishlist', wishlistRoutes);
app.use('/addresses', addressRoutes);
app.use('/', uploadRoutes);
app.use('/brands', brandRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'E-commerce API is running...' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!' });
});

// Only start the server and connect to the database in non-production environments.
// On Vercel, NODE_ENV is "production", so the function just exports the app.
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;

  const startServer = async () => {
    try {
      await sequelize.authenticate();
      console.log('Database connected successfully');

      await sequelize.sync({ alter: false });
      console.log('Models synchronized');

      app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`);
      });
    } catch (error) {
      console.error('Unable to start server:', error);
    }
  };

  startServer();
}

module.exports = app;