import { query } from "../../../../lib/db";
import { validateField } from "../../../../utils/utils";

export async function POST(request) {
    try {
        const body = await request.json();
        const { id, curse, payment, dateToStart } = body;
        if (!validateField('curse', curse) || !validateField('payment', payment) || !validateField('dateToStart', dateToStart)) {
            return Response.json({
                success: false,

            }, { status: 403 });
        }

        const result = await query(
            `insert into applications (user_id, course, payment, dateToStart, status)
             values ($1, $2, $3, $4, 'новая')
             returning id, user_id, course, payment, dateToStart, created_at
            `,
            [id, curse, payment, dateToStart]
        );

        const newApp = result.rows[0];

        return Response.json({
            success: true,
            app: newApp,

        }, { status: 201 })
    } catch (e) {
        return Response.json({
            success: false,
        }, { status: 500 });
    }
}