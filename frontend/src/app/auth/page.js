"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { api } from '../../lib/api';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        const res = await api.post('/auth/login', { email: form.email, password: form.password });
        localStorage.setItem('token', res.token);
        location.href = '/';
      } else {
        await api.post('/auth/register', form);
        setIsLogin(true);
      }
    } catch (e) {
      setError(e.message || 'Error');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-neutral-900 p-8 rounded-xl w-full max-w-md shadow-xl">
        <div className="flex flex-col items-center gap-2 mb-6">
          <Image alt="Chalé" src="/img/logo.png" width={64} height={64} />
          <h1 className="text-2xl font-bold">{isLogin ? 'Iniciar sesión' : 'Crear cuenta'}</h1>
        </div>
        <form className="space-y-3" onSubmit={submit}>
          {!isLogin && (
            <input className="w-full px-3 py-2 rounded bg-neutral-800" placeholder="Usuario" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} />
          )}
          <input className="w-full px-3 py-2 rounded bg-neutral-800" placeholder="Email" type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
          <input className="w-full px-3 py-2 rounded bg-neutral-800" placeholder="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button className="w-full bg-brand hover:bg-brand-dark transition rounded py-2 font-semibold">{isLogin ? 'Entrar' : 'Registrarme'}</button>
        </form>
        <button className="mt-4 text-sm text-neutral-300" onClick={()=>setIsLogin(!isLogin)}>
          {isLogin ? '¿No tienes cuenta? Crear una' : '¿Ya tienes cuenta? Inicia sesión'}
        </button>
      </motion.div>
    </div>
  );
}
