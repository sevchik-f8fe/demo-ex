"use client"

import { useEffect, useState } from "react";
import { useLocalStorage } from "../../utils/storageHooks"

const Mine = () => {
    const [mines, setMines] = useState([]);
    const [loading, setLoading] = useState(false);
    const { getData } = useLocalStorage();

    useEffect(() => {
        const getMyApps = async () => {
            const user = getData('user');

            /**
             * # Объяснение изменения
             *
             * Ранее, если открыть страницу неавтризованным пользователем, Next.js жаловался на то, что поле id отсутствует, так как пришло значение null, и выражение user.id возвращало ошибку.
             * Из-за этого возникало такое сообщение:
             *
             * > Runtime TypeError: can't access property "id", user is null
             *
             * Проверка через опциональную цепочку (user?.id) позволяет избежать такой ошибки.
             * Справка по опциональной цепочке: https://learn.javascript.ru/optional-chaining
             */
            if (!user?.id) return;

            setLoading(true);
            try {
                const res = await fetch('api/applications', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: user.id })
                });
                const data = await res.json();
                if (data.success === true) {
                    setMines(data.apps);
                } else {
                    throw new Error();
                }
            } catch (e) {
                alert('Ошибка');
            } finally {
                setLoading(false);
            }
        }
        getMyApps();
    }, []);

    return (
        <div className="container">
            <h3>Мои заявки</h3>
            <div className="my-apps-list">
                {mines?.length === 0 ? (
                    loading ? <p>загрузка</p> : <p>пока что здесь пусто...</p>
                ) : (
                    mines?.map((mine) => <One key={mine.id} info={mine} />)
                )}
            </div>
        </div>
    );
};

const One = ({ info }) => {
    const [loading, setLoading] = useState(false);
    const [newReview, setNewReview] = useState(info.review || '');
    const [updatedRev, setUpdatedRev] = useState(info.review || '');

    const clickHandle = async () => {
        setLoading(true);
        try {
            const res = await fetch(`api/applications/${info.id}/feedback`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ app_id: info.id, review: newReview })
            });
            const data = await res.json();
            if (data.success === true) {
                setUpdatedRev(data.app?.review);
                alert('Спасибо за отзыв');
            } else {
                throw new Error();
            }
        } catch (e) {
            alert('Ошибка');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container app-card">
            <div className="app-header">
                <span>Заявка #{info.id} от {new Date(info.created_at).toLocaleDateString()}</span>
                <h4>{info.course}</h4>
            </div>
            <div className="app-details">
                <span>способ оплаты: {info.payment}</span>
                <span>статус: {info.status}</span>
                <span>дата начала обучения: {new Date(info.datetostart).toLocaleDateString()}</span>
            </div>
            {info.status === 'обучение завершено' && (
                (info?.review || updatedRev?.length > 0) ? (
                    <div><p>{updatedRev}</p></div>
                ) : (
                    <div className="review-section">
                        <input className="review-input" value={newReview} onChange={(e) => setNewReview(e.target.value.replace(/[`<>]/g, ''))} type="text" />
                        <button className="align-end" disabled={loading} onClick={clickHandle}>{loading ? 'загрузка...' : 'оставить отзыв'}</button>
                    </div>
                )
            )}
        </div>
    );
}

export default Mine;