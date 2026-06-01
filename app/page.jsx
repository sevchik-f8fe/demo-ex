"use client";

import { useLocalStorage } from "@/utils/storageHooks";
import { useEffect, useState } from "react";

export default function Home() {
    return (
        <main style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5em',
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: '500px',
            margin: '0 auto'
        }}>
            <div style={{ width: '100%', maxWidth: '450px' }}>
                <Slider />
            </div>
            <div className="container application-form">
                <Form />
            </div>
        </main>
    );
}

const Slider = () => {
    const images = ['image06.jpg', 'image07.jpg', 'image08.webp', 'image09.webp'];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

    return (
        <div className="slider-container">
            <button className="slider-btn slider-btn-prev" onClick={prevSlide}>{'<'}</button>
            <button className="slider-btn slider-btn-next" onClick={nextSlide}>{'>'}</button>
            <div className="slider-wrapper" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {images.map((img, idx) => (
                    <div key={idx} className="slider-slide">
                        <img src={img} alt={`Slide ${idx + 1}`} className="slider-img" />
                    </div>
                ))}
            </div>
        </div>
    );
};

const Form = () => {
    const [formData, setFormData] = useState({ curse: 'Основы алгоритмизации и программирования', dateToStart: '', payment: '' });
    const [loading, setLoading] = useState(false);
    const [userID, setUserID] = useState('');
    const { getData } = useLocalStorage();

    const curses = [
        { id: 'Основы алгоритмизации и программирования', value: 'Основы алгоритмизации и программирования' },
        { id: 'Основы веб-дизайна', value: 'Основы веб-дизайна' },
        { id: 'Основы проектирования баз данных', value: 'Основы проектирования баз данных' }
    ];

    const validateFields = () => {
        if (formData.curse === '' || formData.payment === '' || formData.dateToStart === '') {
            alert('Заполните все поля');
            return false;
        }
        const user = getData('user');
        if (!user) {
            alert('Вам нужно зарегистрироваться');
            return false;
        }
        setUserID(user.id);
        return true;
    };

    const createApp = async () => {
        if (!validateFields()) return;
        setLoading(true);
        try {
            const res = await fetch('api/applications/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, id: userID })
            });
            const data = await res.json();
            if (data.success === true) {
                alert('Ваша заявка успешно создана');
            } else {
                throw new Error();
            }
        } catch (e) {
            alert('Ошибка.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <h3>Оставить заявку</h3>
            <div className="form-fields">
                <label>
                    выберите курс
                    <select value={formData.curse} onChange={(e) => setFormData({ ...formData, curse: e.target.value })}>
                        {curses.map((curse) => <option key={curse.id} value={curse.id}>{curse.value}</option>)}
                    </select>
                </label>
                <label>
                    выберите желаемую дату начала курса
                    <input type="date" value={formData.dateToStart} onChange={(e) => setFormData({ ...formData, dateToStart: e.target.value })} />
                </label>
                <div className="radio-group">
                    <span>выберите способ оплаты</span>
                    <div className="radio-option">
                        <input type="radio" id="cash" name="payment" value="наличными" checked={formData.payment === 'наличными'} onChange={(e) => setFormData({ ...formData, payment: e.target.value })} />
                        <label htmlFor="cash">наличными</label>
                    </div>
                    <div className="radio-option">
                        <input type="radio" id="transfer" name="payment" value="переводом по номеру телефона" checked={formData.payment === 'переводом по номеру телефона'} onChange={(e) => setFormData({ ...formData, payment: e.target.value })} />
                        <label htmlFor="transfer">переводом по номеру телефона</label>
                    </div>
                </div>
            </div>
            <button className="align-end" disabled={loading} onClick={createApp}>{loading ? 'Загрузка...' : 'Отправить'}</button>
        </>
    );
};