"use client"

import Image from "next/image";
import logo from "../public/image03.png"
import Link from "next/link";
import { useLocalStorage } from "@/utils/storageHooks";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const NavigationComponent = () => {
    const { getData } = useLocalStorage();
    const [user, setUser] = useState(null);
    const pathname = usePathname();

    useEffect(() => {
        const user = getData('user');
        if (user && user.login) {
            setUser(user);
        }
    }, [pathname]);

    const pages = [
        { link: '/', title: 'главная' },
        { link: '/mine', title: 'мои заявки' },
        { link: '/auth', title: 'войти' },
    ]

    return (
        <nav className="navigation">
            <div className="nav-logo">
                <Image
                    src={logo}
                    alt="logo"
                    width={70}
                    height={40}
                />
                <h3>Корочки.есть</h3>
            </div>

            <div className="nav-links">
                {pages.map((page) => (
                    <Link key={page.link} href={page.link}>
                        <div className="link">{page.title}</div>
                    </Link>
                ))}
                {(user?.role === 'admin') && (
                    <Link href={'/admin'}>
                        <div className="link">админ-панель</div>
                    </Link>
                )}
                {user?.login && <p className="user-login">{user.login}</p>}
            </div>
        </nav>
    );
};

export default NavigationComponent;