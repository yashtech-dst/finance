import userService from "../services/user.service.js";

export const register = async (req, res) => {
    const { username, email, password, fullName } = req.body;
    const user = await userService.createUser({ username, email, password, fullName });

    res.json({ message: "User registered successfully", user, status: 201 });
}

export const login = async (req, res) => {
    const { email, password } = req.body;

    // console.log(req.body)

    const user = await userService.getUserByEmail(email);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await userService.matchPassword(user, password);

    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    const accessToken = userService.getAccessToken(user);
    const refreshToken = userService.getRefreshToken(user);

    const userData = {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        token: accessToken,
        refreshToken
    };

    res.cookie("token", accessToken, { httpOnly: true, secure: process.env.NODE_ENV === "production" }).cookie("refresh", refreshToken, { httpOnly: true, secure: process.env.NODE_ENV === "production" }).json({ message: "Login successful", userData, status: 200 });
}

export const logout = async (req, res) => {
    res.clearCookie("token").clearCookie("refresh").json({ message: "Logout successfull" })
}

export const refreshToken = async (req, res) => {
    const { email } = req.user;

    const user = await userService.getUserByEmail(email);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const token = userService.getAccessToken(user);

    const userData = {
        id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
        token: token
    };
    res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production" }).json({ message: "Token refreshed successfully", userData, status: 200 });
}