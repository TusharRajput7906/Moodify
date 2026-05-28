import { login, register, getMe, logout } from "../services/auth.api";
import { useContext } from "react";
import { authContext } from "../auth.context";

export const useAuth = () => {
    const context = useContext(authContext);

    if (!context) {
        throw new Error("useAuth must be used within <AuthProvider>.");
    }

    const {user, setUser , loading , setLoading} = context;

    async function handleRegister({username,email,password}) {
        setLoading(true);
        try {
            const data = await register({username, email , password});
            setUser(data.user);
            return data;
        } finally {
            setLoading(false);
        }
    }

    async function handleLogin({username,email,password}) {
        setLoading(true);
        try {
            const data = await login({username, email , password});
            setUser(data.user);
            return data;
        } finally {
            setLoading(false);
        }
    }

    async function handleGetMe() {
        setLoading(true);
        try {
            const data = await getMe();
            setUser(data.user);
            return data;
        } catch (error) {
            // Typically 401 when not logged in.
            setUser(null);
            return null;
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        setLoading(true);
        try {
            const data = await logout();
            setUser(null);
            return data;
        } finally {
            setLoading(false);
        }
    }

    return {
        user, loading, handleRegister, handleLogin, handleGetMe, handleLogout
    }
};
