module.exports = function(req, res, next) {
  req.session.counter = (req.session.counter || 0) + 1;
  next();
};
