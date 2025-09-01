import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { login } from '../service'

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleClick = async () => {
    try {
      const res = await login({ username, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userId', res.data.user.id);
      navigate('/');
    } catch (err) {
      alert('Login uğursuz oldu. Zəhmət olmasa məlumatları yoxla.');
      console.error(err);
    }
  };

  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6 space-y-6">
        <h2 className="text-2xl font-semibold text-center">Daxil ol</h2>

        <div>
          <label className="block mb-1 text-sm text-gray-700">İstifadəçi adı</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="username"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-700">Şifrə</label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded px-3 py-2"
            placeholder="••••••••"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex justify-between text-sm">
          <Link to="/auth/register" className="text-blue-600 hover:underline">
            Qeydiyyat
          </Link>
        </div>

        <button
          onClick={handleClick}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Daxil ol
        </button>
      
      </div>
    </section>
  );
};

export default Login;