"use client"

import { useEffect, useState } from "react";
import { useLocalStorage } from "../../utils/storageHooks";

const Admin = () => {
    const [filters, setFilters] = useState({ status: '', payment: '' });
    const [page, setPage] = useState(1);
    const [data, setData] = useState([]);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(false);

    const resetHandle = () => {
        setFilters({ status: '', payment: '' })
        setPage(1);
        fetchUsers({ status: '', payment: '', page: 1 });
    }

    const { getData } = useLocalStorage();

    const fetchUsers = async (currentFilters) => {
        if (getData('user').role !== 'admin') return;
        setLoading(true);

        try {
            const res = await fetch('api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ page: currentFilters.page, filters: currentFilters })
            });
            const dataRes = await res.json();
            if (dataRes.success === true) {
                setData(dataRes.apps);
                setHasMore(dataRes.hasMore);
            } else {
                throw new Error();
            }
        } catch (e) {
            alert('Ошибка');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers({ status: '', payment: '' });
    }, []);

    const goNext = async () => {
        if (loading || !hasMore) return;
        await fetchUsers({ status: filters.status, payment: filters.payment, page: page + 1 })
        setPage(prev => prev + 1);
    }

    const goPrev = async () => {
        if (loading || page <= 1) return;
        await fetchUsers({ status: filters.status, payment: filters.payment, page: page - 1 })
        setPage(prev => prev - 1);
    }

    const searchClickHandle = async () => {
        setPage(1);
        if (loading) return;
        await fetchUsers({ status: filters.status, payment: filters.payment, page: 1 })
    }

    return (
        <div>
            <div className="admin-filters">
                <div>
                    <label htmlFor="status">статус заявок:</label>
                    <select
                        value={filters.status}
                        onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                        name="status" id="status"
                    >
                        <option value="">по умолчанию</option>
                        <option value="новая">новая</option>
                        <option value="идет обучение">идет обучение</option>
                        <option value="обучение завершено">обучение завершено</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="payment">способ платы:</label>
                    <select
                        value={filters.payment}
                        onChange={(e) => setFilters({ ...filters, payment: e.target.value })}
                        name="payment" id="payment"
                    >
                        <option value="">по умолчанию</option>
                        <option value="наличными">наличными</option>
                        <option value="переводом по номеру телефона">переводом по номеру телефона</option>
                    </select>
                </div>

                <div className="admin-btn-container">
                    <button onClick={searchClickHandle}>поиск</button>
                    <button onClick={resetHandle}>сбросить</button>
                </div>
            </div>

            <div className="users-list">
                {data?.length === 0 ? (
                    loading ? <p style={{ alignSelf: 'center' }}>загрузка...</p> : <p style={{ alignSelf: 'center' }}>заявок нет</p>
                ) : (
                    data?.map((user) => <User key={user.id} info={user} />)
                )}
            </div>

            <div className="pagination">
                <button onClick={goPrev} disabled={page <= 1}>{'<'}</button>
                <span>{page}</span>
                <button onClick={goNext} disabled={!hasMore}>{'>'}</button>
            </div>
        </div>
    );
};

const User = ({ info }) => {
    const [newStatus, setNewStatus] = useState(info.status);
    const [loading, setLoading] = useState(false);

    const clickHandle = async () => {
        setLoading(true);
        try {
            const res = await fetch(`api/applications/${info.id}/status`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ newStatus, app_id: info.id })
            });
            const data = await res.json();
            if (data.success === true) {
                alert('Статус заявки обновлен');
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
        <div className="container user-card">
            <h4>Заявка №{info.id}</h4>
            <div className="user-info">
                <span>{info.fullname}</span> | <span>{info.course}</span> | <span>{info.phone}</span> | <span>{info.email}</span> | <span>{new Date(info.datetostart).toLocaleDateString()}</span> | <span>{info.payment}</span> | <span>от {new Date(info.created_at).toLocaleDateString()}</span>
            </div>
            <div className="user-actions">
                <select className="status-select" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                    <option value="новая">новая</option>
                    <option value="идет обучение">идет обучение</option>
                    <option value="обучение завершено">обучение завершено</option>
                </select>
                <button onClick={clickHandle} disabled={loading}>{loading ? 'загрузка...' : 'сохранить'}</button>
            </div>
        </div>
    );
}

export default Admin;