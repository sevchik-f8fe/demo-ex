"use client"
import Link from "next/link";
import { useState } from "react";
import { useLocalStorage } from "../../utils/storageHooks";
import { useRouter } from "next/navigation";

const RegistrPage = () => {
    const [formData, setFormData] = useState({ login: '', password: '', phone: '8', fullname: '', email: '' })
    const [loading, setLoading] = useState(false);
    const { saveData } = useLocalStorage();
    const router = useRouter();

    const validateFields = () => {
        if (formData.login.length < 6) {
            alert('Логин должен быть минимум 6 символов');
            return false;
        }
        if (formData.password.length < 8) {
            alert('Пароль должен быть минимум 8 символов');
            return false;
        }
        if (!formData.fullname.trim()) {
            alert('Введите ФИО');
            return false;
        }
        if (formData.phone.length < 15) {
            alert('Введите корректный номер телефона');
            return false;
        }
        if (!formData.email.includes('@')) {
            alert('Введите корректный email');
            return false;
        }
        return true
    }

    const createUser = async () => {
        if (!validateFields()) return;
        setLoading(true);
        try {
            const res = await fetch('api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json;charset=utf-8' },
                body: JSON.stringify({
                    login: formData.login.trim(),
                    password: formData.password.trim(),
                    email: formData.email.trim(),
                    phone: formData.phone.trim(),
                    fullname: formData.fullname.trim()
                })
            });
            const data = await res.json();
            if (data.success === true) {
                saveData('user', data.user);
                router.push('/');
            } else {
                throw new Error();
            }
        } catch (e) {
            alert('Ошибка.');
        } finally {
            setLoading(false);
        }
    }

    const formatPhone = (inputValue) => {
        let digits = inputValue.replace(/\D/g, '').slice(0, 11);
        if (!digits.startsWith('8') && digits.length > 0) {
            digits = '8' + digits.slice(0, 10);
        } else if (digits.length === 0) {
            digits = '8';
        }
        let result = digits[0] || '';
        if (digits.length > 1) result += '(' + digits.slice(1, 4);
        if (digits.length > 4) result += ')' + digits.slice(4, 7);
        if (digits.length > 7) result += '-' + digits.slice(7, 9);
        if (digits.length > 9) result += '-' + digits.slice(9, 11);
        return result;
    };

    const handleChangePhone = (e) => {
        const formatted = formatPhone(e.target.value);
        setFormData({ ...formData, phone: formatted });
    };

    const fields = [
        { id: 'login', label: 'логин: латиница/цифры, мин - 6 символов', type: 'text', value: formData.login, onchange: (e) => setFormData({ ...formData, login: e.target.value.replace(/[^a-zA-Z0-9]/g, '') }) },
        { id: 'password', label: 'пароль: мин - 8 символов', type: 'password', value: formData.password, onchange: (e) => setFormData({ ...formData, password: e.target.value }) },
        { id: 'fullname', label: 'ФИО: кириллица/пробелы', type: 'text', value: formData.fullname, onchange: (e) => setFormData({ ...formData, fullname: e.target.value.replace(/[^а-яА-ЯёЁ\s]/g, '') }) },
        { id: 'phone', label: 'телефон: 8(XXX)XXX-XX-XX', type: 'text', value: formData.phone, onchange: handleChangePhone },
        { id: 'email', label: 'email', type: 'email', value: formData.email, onchange: (e) => setFormData({ ...formData, email: e.target.value.replace(/[^a-zA-Z0-9@.!_]/g, '') }) },
    ];

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-header">
                    <h3>Регистрация</h3>
                    <Link href='/auth'><p className="text-link">уже есть аккаунт? войти</p></Link>
                </div>
                <div className="auth-form">
                    {fields.map((field) => (
                        <label key={field.id} htmlFor={field.id}>
                            {field.label}
                            <input
                                value={field.value}
                                type={field.type}
                                onChange={field.onchange}
                                name={field.id}
                                autoComplete="off"
                                placeholder={field.label}
                            />
                        </label>
                    ))}
                </div>
                <button className="align-end" disabled={loading} onClick={createUser}>{loading ? 'Загрузка...' : 'Далее'}</button>
            </div>
        </div>
    );
};

export default RegistrPage;