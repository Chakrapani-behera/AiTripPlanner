"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    AuthContextType,
    User,
} from "@/lib/types/auth.types";

import {
    getUserData,
    signOut,
} from "@/lib/api/auth";

const AuthContext =
    createContext<AuthContextType | null>(null);

export const AuthProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {

    const [user, setUser] =
        useState<User | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [
        sessionExpired,
        setSessionExpired,
    ] = useState(false);

    const fetchUser = async () => {

        try {

            setLoading(true);

            const data =
                await getUserData();

            setUser(data.user);

        } catch {

            setUser(null);

        } finally {

            setLoading(false);

        }

    };

    const logoutUser = async () => {

        try {

            await signOut();

        } finally {

            setUser(null);

        }

    };

    useEffect(() => {

        fetchUser();

    }, []);

    return (

        <AuthContext.Provider
            value={{
                user,
                fetchUser,
                loading,
                sessionExpired,
                setSessionExpired,
                logoutUser,
            }}
        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth = () => {

    const context =
        useContext(AuthContext);

    if (!context) {

        throw new Error(
            "Children must be wrapped with AuthProvider"
        );

    }

    return context;

};