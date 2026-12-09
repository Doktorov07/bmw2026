var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  req.session.visited = true;
  res.render('index', { title: 'BMW' });
});

module.exports = router;
