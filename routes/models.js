var express = require('express');
var createError = require('http-errors');
var Model = require('../models/model').Model;
var router = express.Router();
var countView = require('../middlewares/countView');
var checkAuth = require('../middlewares/checkAuth');

router.get('/', function(req, res) {
  res.redirect('/');
});

router.get('/:nick', checkAuth, async function(req, res, next) {
  try {
    var model = await Model.findOne({ nick: req.params.nick }).lean();
    if (!model) return next(createError(404, 'Модель BMW не найдена'));
    countView(req);
    res.render('bmw', {
      title: model.title,
      picture: model.avatar,
      desc: model.desc
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
