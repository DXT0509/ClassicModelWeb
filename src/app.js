require('dotenv').config();

const express = require('express');
const path = require('path');

const indexRoutes = require('./routes/index');
const statsRoutes = require('./routes/stats');
const reportsRoutes = require('./routes/reports');
const searchRoutes = require('./routes/search');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup (vẫn giữ EJS cho server-side render nếu cần)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Trang React UI đơn giản tại /react
app.get('/react', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'react-index.html'));
});

// Routes HTML (EJS) hiện có
app.use('/', indexRoutes);
app.use('/stats', statsRoutes);
app.use('/reports', reportsRoutes);
app.use('/search', searchRoutes);

// API JSON cho React frontend
app.use('/api', apiRoutes);

// 404 handler
app.use((req, res) => {
  // Nếu request bắt đầu bằng /api thì trả JSON 404
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'API endpoint not found' });
  }

  res.status(404).render('errors/404', { title: 'Không tìm thấy trang' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);

  if (req.path.startsWith('/api')) {
    return res.status(500).json({ message: 'Internal server error' });
  }

  res.status(500).render('errors/500', { title: 'Lỗi hệ thống', error: err });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
