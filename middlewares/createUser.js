var User = require('../models/user').User;

module.exports = async function(req, res, next) {
  res.locals.user = null;
  try {
    if (req.session.user_id) {
      res.locals.user = await User.findById(req.session.user_id).select('username').lean();
      if (!res.locals.user) delete req.session.user_id;
    }
    next();
  } catch (error) {
    next(error);
  }
};
