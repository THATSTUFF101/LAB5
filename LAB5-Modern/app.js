const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const clientRoutes = require('./routes/clientRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Layouts
app.use(expressLayouts);
app.set('layout', 'layouts/main');

// Static assets
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', clientRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('pages/home', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});