const authService = require("../services/auth.service");
const sendResponse = require("../utils/response");

const register = async (req, res) =>{
    try {
        const user = await authService.register(req.body);
        return sendResponse(
            res, 201, true, "User registered Successfully!", user
        );
    } catch (error) {
        return sendResponse(
            res, 400, false, error.message
        )
    }
};

const login = async(req, res) => {
    try {
        const result = await authService.login(req.body);
        return sendResponse(res, 200, true, 'Login successful', result);
    } catch (error) {
        return sendResponse(res, 401, false, error.message);
    }
};

const profile = async(req, res) =>{
    return sendResponse(res, 200, true, "Profile Fetched successfully!", req.user);
};

const logout = async (req, res) => {
    try {
        const token = req.headers.authorization.split(' ')[1];
        await authService.logout(token);
        return sendResponse(res, 200, true, 'Logout successful');
    } catch (error) {
        return sendResponse(res, 400, false, error.message);
    }
};

module.exports= {
    register, login, profile, logout
}