import React from 'react';
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md p-8 space-y-8 bg-black bg-opacity-50 backdrop-blur-lg rounded-xl shadow-2xl animate-fade-in">
        <h2 className="text-3xl font-bold text-center text-white">Admin Login</h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;