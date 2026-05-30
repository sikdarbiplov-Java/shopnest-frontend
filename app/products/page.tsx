'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaComments } from 'react-icons/fa';

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
};

export default function ProductsPage() {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem('token');

    // Redirect if not logged in
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:3000/products', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`, // if protected API
          },
        });

        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Products
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 cursor-pointer"
        >
          Logout
        </button>
      </div>

      {/* Content */}
      <div className="p-6">

        {loading ? (
          <p className="text-center text-gray-600">
            Loading...
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {products.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-5 border"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.name}
                </h2>

                <p className="text-gray-600 mb-3">
                  {item.description}
                </p>

                <p className="text-green-600 font-bold text-lg mb-4">
                  ₹{item.price}
                </p>

                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                  Add to Cart
                </button>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* 💬 CHAT ICON (Floating Button) */}
      <button
        onClick={() => router.push('/chat')}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition cursor-pointer"
      >
        <FaComments size={20} />
      </button>

    </div>
  );
}