'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../services/api';

type User = {
  id: number;
  name: string;
  role: string;
};

export default function ChatListPage() {
  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // ✅ Load current user from sessionStorage
  useEffect(() => {
    const storedUser = sessionStorage.getItem('user');

    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  // ✅ Load users after currentUser is ready
  useEffect(() => {
    if (!currentUser) return;
    loadUsers(currentUser.role);
  }, [currentUser]);

  // ✅ Load ALL users and filter by role
  const loadUsers = async (role: string) => {
    try {
      const res = await api.get('/users/getUsers');

      const allUsers: User[] = res.data;

      // 🔥 ROLE LOGIC HERE
      let filteredUsers: User[] = [];

      if (role === 'CUSTOMER') {
        // CUSTOMER → show VENDORS
        filteredUsers = allUsers.filter(u => u.role === 'VENDOR');
      } else if (role === 'VENDOR') {
        // VENDOR → show CUSTOMERS
        filteredUsers = allUsers.filter(u => u.role === 'CUSTOMER');
      }

      setUsers(filteredUsers);
    } catch (err) {
      console.error('Error loading users', err);
    }
  };

  if (!currentUser) return <div>Loading...</div>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-6 text-black">
        {currentUser.role === 'CUSTOMER'
          ? 'Select Vendor'
          : 'Select Customer'}
      </h1>

      <div className="space-y-3">
        {users.map((u) => (
          <div
            key={u.id}
            onClick={() => router.push(`/chat/${u.id}`)}
            className="p-4 bg-white rounded shadow cursor-pointer hover:bg-gray-100 text-black"
          >
            <div className="font-semibold">{u.name}</div>
            {/* <div className="text-sm text-gray-500">
              {u.role}
            </div> */}
          </div>
        ))}
      </div>

    </div>
  );
}