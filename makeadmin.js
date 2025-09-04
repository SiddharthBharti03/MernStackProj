const User = require('./models/User');
const bcrypt = require('bcrypt');

async function makeAdmin(){
    try {
        let user = await User.findOne({email: 'sidbharti90@gmail.com'});
        if(user) {
            console.log("User updated....");
        } else {
        let user = new User();
        user.firstName = 'siddharth';
        user.lastName = 'bharti';
        user.email = 'sidbharti90@gmail.com';
        let encryptedPassword = bcrypt.hashSync('sid0305', 10);
        user.password = encryptedPassword;
        user.userType = 'Admin';
        await user.save();
        console.log("Admin User created....");
        }
    } catch (error) {
        console.log(error);
    }
}

module.exports = makeAdmin;