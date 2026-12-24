var express = require('express');
var router = express.Router();
var User = require('../models/user').User;

router.get('/', function(req, res) {
  req.session.greeting = 'Добро пожаловать в BMW!';
  res.cookie('greeting', 'BMW', { maxAge: 60 * 1000, httpOnly: true, sameSite: 'lax' });
  res.render('index', { title: 'BMW', counter: req.session.counter });
});

router.get('/logreg', function(req, res) {
  res.render('logreg', { title: 'Регистрация и вход', error: null, username: '' });
});

router.post('/logreg', async function(req, res, next) {
  var username = typeof req.body.username === 'string' ? req.body.username.trim() : '';
  var password = req.body.password;
  if (!username || username.length > 64 || typeof password !== 'string' ||
      !password || password.length > 128) {
    return res.status(400).render('logreg', {
      title: 'Регистрация и вход',
      error: 'Введите имя пользователя и пароль допустимой длины.',
      username: username.slice(0, 64)
    });
  }
  try {
    await User.init();
    var user = await User.findOne({ username: username }).select('+hashedPassword +salt');
    if (!user) {
      try {
        user = new User({ username: username, password: password });
        await user.save();
      } catch (error) {
        if (error.code !== 11000) throw error;
        user = await User.findOne({ username: username }).select('+hashedPassword +salt');
      }
    }
    if (!user || !(await user.checkPassword(password))) {
      return res.status(401).render('logreg', {
        title: 'Регистрация и вход',
        error: 'Неверное имя пользователя или пароль.',
        username: username
      });
    }

    var counter = req.session.counter;
    req.session.regenerate(function(error) {
      if (error) return next(error);
      req.session.user_id = user.id;
      req.session.counter = counter;
      req.session.save(function(error) {
        if (error) return next(error);
        res.redirect('/');
      });
    });
  } catch (error) {
    next(error);
  }
});

router.post('/logout', function(req, res, next) {
  req.session.destroy(function(error) {
    if (error) return next(error);
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;
