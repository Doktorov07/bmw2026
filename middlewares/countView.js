module.exports = function(req) {
  req.session.counter = (req.session.counter || 0) + 1;
  return req.session.counter;
};
