var express = require('express');
var router = express.Router();
var countView = require('../middlewares/countView');

router.get('/', function(req, res) {
  req.session.greeting = 'Добро пожаловать в BMW!';
  res.cookie('greeting', 'BMW', { maxAge: 60 * 1000, httpOnly: true, sameSite: 'lax' });
  res.render('index', { title: 'BMW', counter: countView(req) });
});

router.get('/logreg', function(req, res) {
  res.render('logreg', { title: 'Регистрация и вход' });
});

router.post('/logreg', function(req, res) {
  var username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  var password = req.body.password;
  if (!username || username.length > 64 || typeof password !== 'string' ||
      !password || password.length > 128) {
    return res.status(400).send('Введите имя пользователя и пароль.');
  }
  res.redirect('/');
});

module.exports = router;
