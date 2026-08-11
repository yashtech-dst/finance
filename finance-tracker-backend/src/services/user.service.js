import User from "../models/user.model.js";

class UserService {
   async createUser({email, username, password, fullName}) {
        const user = new User({email, username, fullName, password});

        await user.save()

        return user;
    }
    async matchPassword(user, candidatePassword) {
        return user.comparePassword(candidatePassword);
    }

    async getUserByEmail(email) {
        return await User.findOne({ email });
    }

    getAccessToken(user) {
        return User.generateAccessToken(user);
    }

    getRefreshToken(user) {
        return User.generateRefreshToken(user);
    }
}

const userService = new UserService();

export default userService;