"use client"
import Link from "next/link";
import { useState } from "react";
import { useLocalStorage } from "../../utils/storageHooks";
import { useRouter } from "next/navigation";

const AuthPage = () => {
    const [formData, setFormData] = useState({ login: '', password: '' })
    const [loading, setLoading] = useState(false);
    const { saveData } = useLocalStorage();
    const router = useRouter();

    const validateFields = () => {
        if (formData.login == 'Admin') return true;
        if (formData.login.length < 6) {
            alert('Логин должен быть минимум 6 символов');
            return false;
        }
        if (formData.password.length < 8) {
            alert('Пароль должен быть минимум 8 символов');
            return false;
        }
        return true;
    }

    const signIn = async () => {
        if (!validateFields()) return;
        setLoading(true);
        try {
            const res = await fetch('api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json;charset=utf-8' },
                body: JSON.stringify({ login: formData.login.trim(), password: formData.password.trim() })
            });
            const data = await res.json();
            if (data.success === true) {
                saveData('user', data.user);
                router.push(data.user?.role === 'user' ? '/' : '/admin');
            } else {
                throw new Error();
            }
        } catch (e) {
            alert('Ошибка.');
        } finally {
            setLoading(false);
        }
    }

    const fields = [
        { id: 'login', label: 'логин', type: 'text', value: formData.login, onchange: (e) => setFormData({ ...formData, login: e.target.value.replace(/[^a-zA-Z0-9]/g, '') }) },
        { id: 'password', label: 'пароль', type: 'password', value: formData.password, onchange: (e) => setFormData({ ...formData, password: e.target.value }) },
    ];

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-header">
                    <h3>Авторизация</h3>
                    <Link href='/registr'><p className="text-link">еще нет аккаунта? регистрация</p></Link>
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
                <button className="align-end" disabled={loading} onClick={signIn}>{loading ? 'Загрузка...' : 'Далее'}</button>
            </div>
        </div>
    );
};

export default AuthPage;