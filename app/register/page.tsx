'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] =
    useState('');
  const [password, setPassword] =
    useState('');
  const [role, setRole] =
    useState('CUSTOMER');

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  const [success, setSuccess] =
    useState('');

  const register = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      // REGISTER API CALL
      const res = await api.post(
        'http://localhost:3000/auth/register',
        {
          name: name,
          email: email,
          password: password,
          role: role,
        }
      );

      setSuccess(
        res.data.message ||
          'Registered Successfully'
      );

      setTimeout(() => {
        router.push('/login');
      }, 1200);
    } catch (err: any) {

      setError(
        err?.response?.data?.message ||
          'Registration failed'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">
          {/* ShopNest Register */} Register
        </h1>

        <form
          onSubmit={register}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Enter name"
            className="w-full border border-gray-300 text-gray-900 placeholder-gray-500 p-3 rounded-lg"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          <input
            type="email"
            placeholder="Enter email"
            className="w-full border border-gray-300 text-gray-900 placeholder-gray-500 p-3 rounded-lg"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter password"
            className="w-full border border-gray-300 text-gray-900 placeholder-gray-500 p-3 rounded-lg"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            required
          />

          <select
            className="w-full border border-gray-300 text-gray-900 p-3 rounded-lg"
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
            }
          >
            <option value="CUSTOMER">
              Customer
            </option>
            <option value="VENDOR">
              Vendor
            </option>
          </select>

          {error && (
            <p className="text-red-600 text-sm font-medium">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-600 text-sm font-medium">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
          >
            {loading
              ? 'Registering...'
              : 'Register'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-700 mt-5">
          Already have an account?{' '}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() =>
              router.push('/login')
            }
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}