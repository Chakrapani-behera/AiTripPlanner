import { userZodSchema } from "../../validators/userValidator.js"
import User from "../../models/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
export const signup = async (req, res) => {
   try {
      const userValidateData = userZodSchema.parse(req.body)
      const { email, password, provider } = userValidateData
      const isEmailExist = await User.findOne({ email })
      if (isEmailExist) return res.status(409).json({ error: "email already exist" })
      let hashedPassword = undefined
      if (provider === "local") {
         hashedPassword = await bcrypt.hash(password, 10)
      }
      const newUser = await User.create({ ...userValidateData, password: hashedPassword })
      return res.status(201).json({ message: "user created successfully" })

   } catch (e) {
      if (e.name === "ZodError") {
         const errors = JSON.parse(e.message);
         return res.status(400).json({ error: errors[0].message });
      }
      res.status(500).json({ error: "Server error" })
   }
}
export const signin = async (req, res) => {
   try {
      const { email, password } = req.body
      const user = await User.findOne({ email })
      if (!user) {
         return res.status(404).json({ error: "user not found" })
      }
      if (user.provider !== "local") return res.status(400).json({ error: "Login with google" })
      const isPassword = await bcrypt.compare(password, user.password)
      if (!isPassword) return res.status(401).json({ error: "Invalid password" })
      const accessToken = jwt.sign({ userid: user._id }, process.env.JWT_SECRET, { expiresIn: "5m" })
      const refreshToken = jwt.sign({ userid: user._id }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" })
      const isProduction = process.env.NODE_ENV === "production";
      const cookieOptions = { httpOnly: true, secure: isProduction, sameSite: isProduction ? "none" : "lax" };
      res.cookie("refreshToken", refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 })
      res.cookie("accessToken", accessToken, { ...cookieOptions, maxAge: 5 * 60 * 1000 })
      const hashedRefreshToken = await bcrypt.hash(refreshToken, 10)
      user.refreshToken = hashedRefreshToken
      user.refreshTokenExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      await user.save()
      return res.status(200).json({ message: "successfully logged in"})
   } catch (e) {
      return res.status(500).json({ error: "Server error" });
   }

}
export const getCurrentUser = async (req, res) => {
   try {
      const { userid } = req.user;
      const user = await User.findById(userid).select("-password -refreshToken -refreshTokenExpiry")
      if (!user) {
         return res.status(404).json({ error: "user not found" })
      }
      return res.status(200).json({ message: "user found", user })
   } catch (e) {
      return res.status(500).json({ error: "Server error" });
   }
}
export const generateNewAccessToken =
   async (req, res) => {

      try {

         const refreshToken =
            req.cookies.refreshToken;

         if (!refreshToken) {
            return res.status(401).json({
               error: "No refresh token provided"
            });
         }

         const decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET
         );

         const user = await User.findById(
            decoded.userid
         );

         if (!user) {
            return res.status(404).json({
               error: "User not found"
            });
         }

         if (!user.refreshToken) {
            return res.status(401).json({
               error: "Please login again"
            });
         }

         if (user.refreshTokenExpiry < new Date()) {

            user.refreshToken = null;
            user.refreshTokenExpiry = null;

            await user.save();

            return res.status(401).json({
               error: "Refresh token expired"
            });
         }

         const isRefreshTokenValid =
            await bcrypt.compare(
               refreshToken,
               user.refreshToken
            );

         if (!isRefreshTokenValid) {
            return res.status(401).json({
               error: "Invalid refresh token"
            });
         }

         const newAccessToken = jwt.sign(
            { userid: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "5m" }
         );
         const isProduction = process.env.NODE_ENV === "production";
         res.cookie("accessToken", newAccessToken, {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            maxAge: 5 * 60 * 1000
         });
         return res.status(200).json({
            message: "New access token generated",
            
         });

      } catch (error) {

         // JWT errors

         if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
         ) {
            return res.status(401).json({
               error: "Invalid or expired refresh token"
            });
         }

         return res.status(500).json({
            error: "Server error"
         });
      }
   }
export const logout = async (req, res) => {

   try {

      const refreshToken =
         req.cookies.refreshToken;

      if (refreshToken) {

         try {

            const decoded = jwt.verify(
               refreshToken,
               process.env.REFRESH_TOKEN_SECRET
            );

            const user = await User.findById(
               decoded.userid
            );

            if (user) {

               user.refreshToken = null;
               user.refreshTokenExpiry = null;

               await user.save();
            }

         } catch (error) {

            // ignore invalid token
         }
      }

      // ALWAYS clear cookie

      const isProduction = process.env.NODE_ENV === "production";
      const clearOptions = { httpOnly: true, secure: isProduction, sameSite: isProduction ? "none" : "lax" };
      res.clearCookie("refreshToken", clearOptions);
      res.clearCookie("accessToken", clearOptions);
      return res.status(200).json({
         message: "Logged out successfully"
      });

   } catch (error) {

      return res.status(500).json({
         error: "Server error"
      });
   }
}
