var Model = require('../models/model').Model;

module.exports = async function(req, res, next) {
  res.locals.nav = [];
  try {
    var menu = await Model.find({}, 'title nick avatar -_id').sort({ title: 1 }).lean();
    res.locals.nav = menu;
    next();
  } catch (error) {
    next(error);
  }
};
