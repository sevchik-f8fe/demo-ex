"use client"

import { useEffect } from "react";
import { useLocalStorage } from "./storageHooks";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

const RedirectHandler = () => {
    const { getData } = useLocalStorage();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const data = getData('user');

        if ((data?.role !== 'admin' && pathname == '/admin') || ((data?.role !== 'user' && data?.role !== 'admin') && pathname == '/mine')) {
            router.push('/');
        }

        return;
    }, [pathname])

    return null;
};

export default RedirectHandler;