import { betterAuth } from "better-auth";
import Database from "better-sqlite3";
 
export const auth = betterAuth({
    modelName: "users_customuser",
    database: new Database("E:\\backend-apps\\blog-api\\db.sqlite3"),
});

