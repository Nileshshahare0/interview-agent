import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "user does not have a token"
            });
        }

        const verifyToken = jwt.verify(
            token,
            process.env.JWTSECRET
        );

        req.userId = verifyToken.userId;

        next();

    } catch (error) {
        console.log("isAuth error:", error);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

export default isAuth;