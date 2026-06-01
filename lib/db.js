import { Pool } from "pg";

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASS,
});

export async function query(text, params) {

    try {
        return await pool.query(text, params);
    } catch (e) {
        throw e
    }

}

export async function getClient() {
    return await pool.connect();
}

