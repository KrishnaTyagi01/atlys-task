import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    email: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => boolean;
    logout: () => void;
    signup: (email: string, password: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('foo-rum-user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (email: string, password: string) => {
        const hardcodedCredentials = [
            { email: 'demo@example.com', password: 'password123' },
            { email: 'test@user.com', password: 'testpass' }
        ];

        const savedCredentials = localStorage.getItem('foo-rum-credentials');
        const signupCredentials = savedCredentials ? JSON.parse(savedCredentials) : [];

        const validCredentials = [...hardcodedCredentials, ...signupCredentials];

        const found = validCredentials.find(c => c.email === email && c.password === password);
        if (found) {
            const userData = { email };
            setUser(userData);
            localStorage.setItem('foo-rum-user', JSON.stringify(userData));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('foo-rum-user');
    };

    const signup = (email: string, password: string) => {
        const savedCredentials = localStorage.getItem('foo-rum-credentials');
        const existingCredentials = savedCredentials ? JSON.parse(savedCredentials) : [];

        const newCredential = { email, password };
        const updatedCredentials = [...existingCredentials, newCredential];

        localStorage.setItem('foo-rum-credentials', JSON.stringify(updatedCredentials));

        const userData = { email };
        setUser(userData);
        localStorage.setItem('foo-rum-user', JSON.stringify(userData));
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, signup }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
