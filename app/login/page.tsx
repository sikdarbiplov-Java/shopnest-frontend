'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] =
    useState('');

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  const login = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError('');

      const res = await api.post(
        '/auth/login',
        {
          email,
          password,
        }
      );

      sessionStorage.setItem(
        'token',
        res.data.access_token
      );

      // ✅ store user
      sessionStorage.setItem('user', JSON.stringify(res.data.user));

      router.push('/products');
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          'Login failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          {/* ShopNest Login */} Login
        </h1>

        <form
          onSubmit={login}
          className="space-y-4"
        >
          <input
            type="email"
            placeholder="Enter email"
            className="w-full border border-gray-300 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter password"
            className="w-full border border-gray-300 text-gray-900 placeholder-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
          />

          {error && (
            <p className="text-red-600 text-sm font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            {loading
              ? 'Logging in...'
              : 'Login'}
          </button>
        </form>

        {/* <p className="text-center text-sm text-gray-700 mt-5">
          Don’t have an account?{' '}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() =>
              router.push('/register')
            }
          >
            Register
          </span>
        </p> */}
      </div>
    </div>
  );
}