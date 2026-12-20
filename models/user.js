var mongoose = require('mongoose');
var crypto = require('node:crypto');
var promisify = require('node:util').promisify;
var scrypt = promisify(crypto.scrypt);

var userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, maxlength: 64 },
  hashedPassword: { type: String, required: true, select: false },
  salt: { type: String, required: true, select: false }
});

userSchema.virtual('password').set(function(password) {
  this.$locals.password = password;
});

userSchema.pre('validate', async function() {
  var password = this.$locals.password;
  if (password === undefined) return;
  this.salt = crypto.randomBytes(16).toString('hex');
  this.hashedPassword = (await scrypt(password, this.salt, 64)).toString('hex');
  delete this.$locals.password;
});

userSchema.methods.checkPassword = async function(password) {
  var expected = Buffer.from(this.hashedPassword, 'hex');
  var actual = await scrypt(password, this.salt, 64);
  return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
};

module.exports.User = mongoose.model('User', userSchema);
