import { query } from "../../../../lib/db";
import { validateField } from "../../../../utils/utils";
import crypto from "crypto";

export async function POST(request) {
    try {
        const body = await request.json();
        const { login, password } = body;
        if (!validateField('login', login) || !validateField('password', password)) {
            return Response.json({
                success: false,
            }, { status: 403 });
        }

        const result = await query(
            `select id, login, password_hash, fullname, phone, email, role, created_at from users where login=$1`,
            [login]
        );

        if (result.rows.length == 0) {
            return Response.json({
                success: false,
            }, { status: 403 });
        }

        const user = result.rows[0];

        const [salt, hash] = user.password_hash.split(':');
        const usersHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha256').toString('hex');

        if (hash !== usersHash) {
            return Response.json({
                success: false,
            }, { status: 403 });
        }

        const { password_hash, ...cleanUser } = user;

        return Response.json({
            success: true,
            user: cleanUser,
        }, { status: 201 })
    } catch (e) {
        return Response.json({
            success: false,
        }, { status: 500 });
    }
}