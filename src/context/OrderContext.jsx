import React, { createContext, useState, useEffect } from 'react';

export const OrderContext = createContext();

const initialMockOrders = [
  {
    id: '#LH-9842',
    clientName: 'Kofi Arhin',
    serviceName: 'Premium Wash & Fold & Dry Clean',
    status: 'Washing',
    date: 'Oct 24, 2024',
    items: [
      { name: 'Premium Wash & Fold', desc: '15 items (Shirts, Trousers)', price: 120 },
      { name: 'Dry Cleaning', desc: '2 suits', price: 80 }
    ],
    total: 200,
    progress: 60,
    estimatedDelivery: 'Tomorrow, 10:00 AM',
    rider: {
      name: 'Emmanuel Tetteh',
      rating: '4.9',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhP6JHcAeSs0fXVwuq58VgBJMxV5kNI8whUw1FlbawlM49PDfxA9LkMuPqDHJxuNmNGKBSU0hvnCijnbgMYSmxNXgq7qlCSsHqKcgrHUN_kWU-DBvqyVwFcL6dCqrbdy7lBy5z2YjEcsAwKxwLuY-qN5QWpPmUwx7bMFSN83XB6poU_Bf3qLSh6Y81Hfw77ugp8PzN8rEkff4lGrz01V3L-Ifj5Axcw3y1FcXq8aU1i2VN1N6Dkp42mdgoQHdaYcze7b-eJWQFqbGs'
    },
    paymentStatus: 'Paid',
    paymentMethod: 'Mobile Money'
  },
  {
    id: '#LH-8821',
    clientName: 'Kwesi Amponsah',
    serviceName: 'Dry Clean & Fold',
    status: 'Washing',
    date: 'Oct 24, 2024',
    items: [
      { name: 'Dry Clean & Fold', desc: '10 items', price: 120 }
    ],
    total: 120,
    progress: 60,
    estimatedDelivery: 'Today, 5:30 PM',
    rider: {
      name: 'Emmanuel Tetteh',
      rating: '4.9',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhP6JHcAeSs0fXVwuq58VgBJMxV5kNI8whUw1FlbawlM49PDfxA9LkMuPqDHJxuNmNGKBSU0hvnCijnbgMYSmxNXgq7qlCSsHqKcgrHUN_kWU-DBvqyVwFcL6dCqrbdy7lBy5z2YjEcsAwKxwLuY-qN5QWpPmUwx7bMFSN83XB6poU_Bf3qLSh6Y81Hfw77ugp8PzN8rEkff4lGrz01V3L-Ifj5Axcw3y1FcXq8aU1i2VN1N6Dkp42mdgoQHdaYcze7b-eJWQFqbGs'
    },
    paymentStatus: 'Paid',
    paymentMethod: 'Mobile Money'
  },
  {
    id: '#LH-8790',
    clientName: 'Yaw Boakye',
    serviceName: 'Ironing Only',
    status: 'Out for Delivery',
    date: 'Oct 22, 2024',
    items: [
      { name: 'Ironing Only', desc: 'Shirts & Trousers', price: 50 }
    ],
    total: 50,
    progress: 95,
    estimatedDelivery: 'Today, 3:00 PM',
    rider: {
      name: 'Emmanuel Tetteh',
      rating: '4.9',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhP6JHcAeSs0fXVwuq58VgBJMxV5kNI8whUw1FlbawlM49PDfxA9LkMuPqDHJxuNmNGKBSU0hvnCijnbgMYSmxNXgq7qlCSsHqKcgrHUN_kWU-DBvqyVwFcL6dCqrbdy7lBy5z2YjEcsAwKxwLuY-qN5QWpPmUwx7bMFSN83XB6poU_Bf3qLSh6Y81Hfw77ugp8PzN8rEkff4lGrz01V3L-Ifj5Axcw3y1FcXq8aU1i2VN1N6Dkp42mdgoQHdaYcze7b-eJWQFqbGs'
    },
    paymentStatus: 'Paid',
    paymentMethod: 'Mobile Money'
  },
  {
    id: '#LH-8755',
    clientName: 'Ama Serwaa',
    serviceName: 'Bulk Wash (10kg)',
    status: 'Pending',
    date: 'Oct 20, 2024',
    items: [
      { name: 'Bulk Wash (10kg)', desc: 'Bed sheets & towels', price: 180 }
    ],
    total: 180,
    progress: 10,
    estimatedDelivery: 'Oct 26, 2024',
    rider: {
      name: 'Emmanuel Tetteh',
      rating: '4.9',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhP6JHcAeSs0fXVwuq58VgBJMxV5kNI8whUw1FlbawlM49PDfxA9LkMuPqDHJxuNmNGKBSU0hvnCijnbgMYSmxNXgq7qlCSsHqKcgrHUN_kWU-DBvqyVwFcL6dCqrbdy7lBy5z2YjEcsAwKxwLuY-qN5QWpPmUwx7bMFSN83XB6poU_Bf3qLSh6Y81Hfw77ugp8PzN8rEkff4lGrz01V3L-Ifj5Axcw3y1FcXq8aU1i2VN1N6Dkp42mdgoQHdaYcze7b-eJWQFqbGs'
    },
    paymentStatus: 'Pending',
    paymentMethod: 'Mobile Money'
  }
];

const statusProgressMap = {
  'Pending': 10,
  'Pickup Scheduled': 25,
  'Picked Up': 40,
  'Washing': 60,
  'Ironing': 75,
  'Ready': 90,
  'Out for Delivery': 95,
  'Delivered': 100
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('laundryhub_orders');
    return saved ? JSON.parse(saved) : initialMockOrders;
  });

  const [activeOrderId, setActiveOrderId] = useState(() => {
    const savedActive = localStorage.getItem('laundryhub_active_order_id');
    return savedActive || '#LH-9842';
  });

  useEffect(() => {
    localStorage.setItem('laundryhub_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('laundryhub_active_order_id', activeOrderId);
  }, [activeOrderId]);

  const addOrder = (order) => {
    const defaultRider = {
      name: 'Emmanuel Tetteh',
      rating: '4.9',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhP6JHcAeSs0fXVwuq58VgBJMxV5kNI8whUw1FlbawlM49PDfxA9LkMuPqDHJxuNmNGKBSU0hvnCijnbgMYSmxNXgq7qlCSsHqKcgrHUN_kWU-DBvqyVwFcL6dCqrbdy7lBy5z2YjEcsAwKxwLuY-qN5QWpPmUwx7bMFSN83XB6poU_Bf3qLSh6Y81Hfw77ugp8PzN8rEkff4lGrz01V3L-Ifj5Axcw3y1FcXq8aU1i2VN1N6Dkp42mdgoQHdaYcze7b-eJWQFqbGs'
    };
    const newOrder = {
      ...order,
      progress: statusProgressMap[order.status] || 10,
      rider: defaultRider
    };
    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(newOrder.id);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            status: newStatus,
            progress: statusProgressMap[newStatus] || order.progress
          };
        }
        return order;
      })
    );
  };

  const getActiveOrder = () => {
    return orders.find(o => o.id === activeOrderId) || orders[0];
  };

  return (
    <OrderContext.Provider value={{
      orders,
      activeOrderId,
      setActiveOrderId,
      addOrder,
      updateOrderStatus,
      activeOrder: getActiveOrder()
    }}>
      {children}
    </OrderContext.Provider>
  );
};
