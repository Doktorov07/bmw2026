var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  req.session.greeting = 'Добро пожаловать в BMW!';
  res.cookie('greeting', 'BMW', { maxAge: 60 * 1000, httpOnly: true, sameSite: 'lax' });
  res.render('index', { title: 'BMW' });
});

module.exports = router;
