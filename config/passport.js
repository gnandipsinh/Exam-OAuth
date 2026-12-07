import passport from "passport";
import googlePassport from "passport-google-oauth20";
import dotenv from "dotenv";
import user from "../model/userModel.js";

dotenv.config({ path: "./.env" });

const googleStrategy = googlePassport.Strategy;

passport.use(
  new googleStrategy(
    {
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      callbackURL: process.env.CALLBACK_URL,
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        const googleId = profile.id;
        const email = profile.emails[0]?.value;

        if (!email) {
          return done(new Error("Google email not found"), null);
        }

        // First check Google ID
        let alreadyUser = await user.findOne({
          google_id: googleId,
        });

        if (alreadyUser) {
          return done(null, alreadyUser);
        }

        // Then check email
        alreadyUser = await user.findOne({
          email: email,
        });

        if (alreadyUser) {
          alreadyUser.google_id = googleId;
          alreadyUser.name = profile.displayName;
          alreadyUser.photo = profile.photos?.[0]?.value || "";

          await alreadyUser.save();

          return done(null, alreadyUser);
        }

        // Create new user only if email doesn't exist
        const newUser = await user.create({
          google_id: googleId,
          name: profile.displayName,
          email: email,
          photo: profile.photos?.[0]?.value || "",
        });

        return done(null, newUser);
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const foundUser = await user.findById(id);

    return done(null, foundUser);
  } catch (error) {
    return done(error, null);
  }
});

export default passport;
