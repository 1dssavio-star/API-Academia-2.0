
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const conn = mysql.createPool({
    host: process.env.BD_HOST,
    user: process.env.BD_USER,
    password: process.env.BD_PASSWORD,
    database: process.env.BD_NAME
});

export default conn;
