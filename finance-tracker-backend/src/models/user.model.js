import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const { Schema } = mongoose;

const userSchema = new Schema({
    fullName: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
}, { timestamps: true });

userSchema.pre('save', async function () {
    const salt = bcrypt.genSaltSync(+process.env.SALT_ROUNDS);
    const hash = bcrypt.hashSync(this.password, salt);

    this.password = hash;
})

userSchema.methods.comparePassword = function (candidatePassword) {
    return bcrypt.compareSync(candidatePassword, this.password);
}

userSchema.statics.generateAccessToken = function (user) {
    const payload = {
        _id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
    };

    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_TOKEN_SECRET, { expiresIn: process.env.JWT_ACCESS_TOKEN_AGE});
    
    return accessToken;
};

userSchema.statics.generateRefreshToken = function (user) {
    const payload = {
        _id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
    };

    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_TOKEN_SECRET, { expiresIn: process.env.JWT_REFRESH_TOKEN_AGE});
    
    return refreshToken;
};

const User = mongoose.model('User', userSchema);

export default User;