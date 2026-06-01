import { query } from "../../../../../lib/db";

export async function POST(request) {
    try {
        const body = await request.json();
        const { review, app_id } = body;

        const app = await query(`update applications 
            set review=$1
            where id=$2
            returning *
            `, [review, app_id]);

        return Response.json({
            success: true,
            app: app.rows[0],
        }, { status: 201 })
    } catch (e) {
        return Response.json({
            success: false,

        }, { status: 500 });
    }
}