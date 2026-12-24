var mongoose = require('mongoose');
var crypto = require('node:crypto');
var assert = require('node:assert/strict');
var User = require('./models/user.js').User;

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026', {
        serverSelectionTimeoutMS: 5000
    });

    var suffix = crypto.randomBytes(8).toString('hex');
    var password = crypto.randomBytes(16).toString('hex');
    var first_user = new User({
        username: 'test_user_' + suffix,
        password: password
    });
    await first_user.save();

    var user = await User.findById(first_user.id).select('+hashedPassword +salt');
    assert.ok(user);
    assert.ok(user.hashedPassword && user.salt);
    assert.ok(user.created instanceof Date);
    assert.notEqual(user.hashedPassword, password);
    assert.equal(await user.checkPassword(password), true);
    assert.equal(await user.checkPassword('wrong_' + password), false);

    console.log('Пользователь сохранён, хеширование и проверка пароля работают.');
}

main()
    .catch(function(error) {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(function() {
        return mongoose.disconnect();
    });
