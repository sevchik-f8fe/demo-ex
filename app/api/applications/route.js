import { query } from "../../../lib/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const { id } = body;

        const result = await query(
            `select id, user_id, payment, course, dateToStart, status, review, created_at from applications where user_id=$1
            `,
            [id]
        );

        const myapps = result.rows;

        return Response.json({
            success: true,
            apps: myapps,
        }, { status: 201 })
    } catch (e) {
        return Response.json({
            success: false,
        }, { status: 500 });
    }
}