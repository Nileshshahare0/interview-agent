import jwt from "jsonwebtoken";

const genToken = (userId) => {
    try {
        const token = jwt.sign(
            { userId: userId },
            process.env.JWTSECRET,
            { expiresIn: "7d" }
        );

        return token;
    } catch (error) {
        console.log(error);
        throw error;
    }
};

export default genToken;