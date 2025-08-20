import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Input from '../common/Input';
import Button from '../common/Button';

const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (error) {
            // Error is handled by useAuth hook
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <Input
                label="Email Address"
                id="email"
                type="email"
                value={email}
                placeholder="e.g., admin@example.com"
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <Input
                label="Password"
                id="password"
                type="password"
                value={password}
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            <Button type="submit" disabled={isLoading} fullWidth>
                {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
        </form>
    );
};

export default LoginForm;