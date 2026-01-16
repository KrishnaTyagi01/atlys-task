import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';

const SignUpPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== repeatPassword) {
            alert('Passwords do not match');
            return;
        }
        signup(email, password);
        navigate('/');
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50/50">
            <div className="w-full max-w-[480px]">
                <header className="flex justify-between items-center mb-12">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 border-4 border-black rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                        </div>
                        <span className="font-bold text-xl">foo-rum</span>
                    </div>
                    <button onClick={() => navigate('/')} className="text-sm font-medium hover:text-gray-600">Back to home</button>
                </header>

                <Card>
                    <div className="flex flex-col items-center text-center mb-8">
                        <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold mb-1">Create an account to continue</h1>
                        <p className="text-gray-400 text-sm">Create an account to access all the features on this app</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Email or username"
                            placeholder="Enter your email or username"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <Input
                            label="Repeat password"
                            type="password"
                            placeholder="Enter your password again"
                            value={repeatPassword}
                            onChange={(e) => setRepeatPassword(e.target.value)}
                            required
                        />
                        <Button fullWidth type="submit" className="py-4">Sign Up</Button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-500">
                        Already have an account? <button onClick={() => navigate('/signin')} className="text-indigo-600 font-bold ml-1 hover:underline">Sign In</button>
                    </p>
                </Card>
            </div>
        </div>
    );
};

export default SignUpPage;
