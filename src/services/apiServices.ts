import { getAuthHeaders } from './authServices';

const API_URL = 'http://localhost:4000';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  genre: string;
  stock: number;
  isbn: string;
  description: string;
  imageUrl: string;
  createdAt: string;
  updatedAt?: string;
}

export interface OrderItem {
  bookId: number;
  title: string;
  price: number;
  quantity: number;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: number;
  userId: number;
  userName: string;
  userEmail: string;
  items: OrderItem[];
  totalPrice: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'paid' | 'unpaid';
  shippingAddress: ShippingAddress;
  createdAt: string;
  updatedAt: string;
}

export const booksAPI = {
  getAll: async (params: { page?: number; limit?: number; search?: string; genre?: string } = {}) => {
    const { page = 1, limit = 10, search = '', genre = '' } = params;
    let url = `${API_URL}/books?_page=${page}&_limit=${limit}`;

    if (search) url += `&q=${search}`;
    if (genre) url += `&genre=${genre}`;

    const response = await fetch(url);
    const books: Book[] = await response.json();
    const total = response.headers.get('X-Total-Count');

    return { books, total: parseInt(total || '') || books.length };
  },

  getAllBooks: async (): Promise<Book[]> => {
    const response = await fetch(`${API_URL}/books`);
    if (!response.ok) throw new Error('Book not found');
    return response.json();
  },

  getById: async (id: number): Promise<Book> => {
    const response = await fetch(`${API_URL}/books/${id}`);
    if (!response.ok) throw new Error('Book not found');
    return response.json();
  },

  create: async (bookData: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>): Promise<Book> => {
    const response = await fetch(`${API_URL}/books`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...bookData, createdAt: new Date().toISOString() })
    });
    if (!response.ok) throw new Error('Failed to create book');
    return response.json();
  },

  update: async (id: number, bookData: Partial<Omit<Book, 'id' | 'createdAt'>>): Promise<Book> => {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...bookData, updatedAt: new Date().toISOString() })
    });
    if (!response.ok) throw new Error('Failed to update book');
    return response.json();
  },

  delete: async (id: number): Promise<boolean> => {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to delete book');
    return true;
  },

  search: async (query: string): Promise<Book[]> => {
    const response = await fetch(`${API_URL}/books?q=${query}`);
    return response.json();
  },

  getByGenre: async (genre: string): Promise<Book[]> => {
    const response = await fetch(`${API_URL}/books?genre=${genre}`);
    return response.json();
  }
};

export const ordersAPI = {
  getAll: async (params: { page?: number; limit?: number; status?: string } = {}) => {
    const { page = 1, limit = 10, status = '' } = params;
    let url = `${API_URL}/orders?_page=${page}&_limit=${limit}&_sort=createdAt&_order=desc`;
    if (status) url += `&status=${status}`;

    const response = await fetch(url, { headers: getAuthHeaders() });
    const orders: Order[] = await response.json();
    const total = response.headers.get('X-Total-Count');
    return { orders, total: parseInt(total || '') || orders.length };
  },

  getById: async (id: number): Promise<Order> => {
    const response = await fetch(`${API_URL}/orders/${id}`, { headers: getAuthHeaders() });
    if (!response.ok) throw new Error('Order not found');
    return response.json();
  },

  getByUserId: async (userId: number): Promise<Order[]> => {
    const response = await fetch(`${API_URL}/orders?userId=${userId}`, { headers: getAuthHeaders() });
    return response.json();
  },

  create: async (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> => {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...orderData, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() })
    });
    if (!response.ok) throw new Error('Failed to create order');
    return response.json();
  },

  updateStatus: async (id: number, status: Order['status']): Promise<Order> => {
    const order = await ordersAPI.getById(id);
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...order, status, updatedAt: new Date().toISOString() })
    });
    if (!response.ok) throw new Error('Failed to update order status');
    return response.json();
  },

  cancel: async (id: number): Promise<Order> => {
    return ordersAPI.updateStatus(id, 'cancelled');
  }
};

export const usersAPI = {
  getById: async (id: number): Promise<User> => {
    const response = await fetch(`${API_URL}/users/${id}`, { headers: getAuthHeaders() });
    if (!response.ok) throw new Error('User not found');
    return response.json();
  },

  update: async (id: number, userData: Partial<Omit<User, 'id' | 'password' | 'createdAt'>>): Promise<User> => {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Failed to update profile');
    return response.json();
  }
};
