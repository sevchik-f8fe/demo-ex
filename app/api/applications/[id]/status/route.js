import { query } from "../../../../../lib/db";
import { validateField } from "../../../../../utils/utils";

export async function POST(request) {
    try {
        const body = await request.json();
        const { newStatus, app_id } = body;

        if (!validateField('status', newStatus)) {
            return Response.json({
                success: false,

            }, { status: 403 });
        }

        const app = await query(`update applications 
            set status=$1
            where id=$2
            returning *
            `, [newStatus, app_id]);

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