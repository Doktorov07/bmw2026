var Model = require('../models/model').Model;

module.exports = async function(req, res, next) {
  try {
    res.locals.nav = await Model.find({}, 'title nick avatar -_id').sort({ title: 1 }).lean();
    next();
  } catch (error) {
    next(error);
  }
};
