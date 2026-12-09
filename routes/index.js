var express = require('express');
var router = express.Router();
var countView = require('../middlewares/countView');

router.get('/', function(req, res) {
  req.session.greeting = 'Добро пожаловать в BMW!';
  res.cookie('greeting', 'BMW', { maxAge: 60 * 1000, httpOnly: true, sameSite: 'lax' });
  res.render('index', { title: 'BMW', counter: countView(req) });
});

module.exports = router;
