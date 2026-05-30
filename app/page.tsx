'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = sessionStorage.getItem('token');

    if (token) {
      router.push('/products');
    } else {
      router.push('/login');
    }
  }, []);

  return null;
}