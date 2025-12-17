import { useEffect, useState } from "react";
import axios from "axios";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

interface Stats {
  books: number;
  orders: number;
  users: number;
  revenue: number;
}

interface MonthlyOrder {
  month: string;
  orders: number;
}

interface WeeklyUser {
  day: string;
  users: number;
}

interface Order {
  id: number;
  userId: number;
  bookId: number;
  totalPrice: number;
  status: string;
}

interface User {
  id: number;
  name: string;
}

interface Book {
  id: number;
  title: string;
}

interface MappedOrder {
  id: number;
  userName: string;
  bookTitle: string;
  totalPrice: number;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<Stats>({
    books: 0,
    orders: 0,
    users: 0,
    revenue: 0,
  });

  const [monthlyOrders, setMonthlyOrders] = useState<MonthlyOrder[]>([]);
  const [weeklyUsers, setWeeklyUsers] = useState<WeeklyUser[]>([]);
  const [recentOrders, setRecentOrders] = useState<MappedOrder[]>([]);
  const [topBooks, setTopBooks] = useState<Book[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [booksRes, ordersRes, usersRes] = await Promise.all([
          axios.get<Book[]>("http://localhost:4000/books"),
          axios.get<Order[]>("http://localhost:4000/orders"),
          axios.get<User[]>("http://localhost:4000/users"),
        ]);

        const books = booksRes.data;
        const orders = ordersRes.data;
        const users = usersRes.data;

        setStats({
          books: books.length,
          orders: orders.length,
          users: users.length,
          revenue: orders.reduce((sum, order) => sum + order.totalPrice, 0),
        });

        const mappedOrders: MappedOrder[] = orders
          .slice() 
          .sort((a, b) => b.id - a.id) 
          .slice(0, 5)
          .map((order) => {
            const user = users.find((u) => u.id === order.userId);
            const book = books.find((b) => b.id === order.bookId);

            return {
              id: order.id,
              userName: user?.name || "Unknown User",
              bookTitle: book?.title || "Unknown Book",
              totalPrice: order.totalPrice,
            };
          });

        setRecentOrders(mappedOrders);

        setMonthlyOrders([
          { month: "Jan", orders: 40 },
          { month: "Feb", orders: 60 },
          { month: "Mar", orders: 75 },
          { month: "Apr", orders: 90 },
          { month: "May", orders: 120 },
        ]);

        setWeeklyUsers([
          { day: "Mon", users: 20 },
          { day: "Tue", users: 35 },
          { day: "Wed", users: 55 },
          { day: "Thu", users: 48 },
          { day: "Fri", users: 70 },
        ]);

        setTopBooks(books.slice(0, 3));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="container-fluid">

      <div className="row g-3 mb-4">
        {[
          { title: "Total Books", value: stats.books },
          { title: "Orders", value: stats.orders },
          { title: "Users", value: stats.users },
          { title: "Revenue", value: `$${stats.revenue}` },
        ].map((item) => (
          <div key={item.title} className="col-12 col-md-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p className="text-muted mb-1">{item.title}</p>
                <h4 className="fw-bold">{item.value}</h4>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-xl-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white fw-bold">Monthly Orders</div>
            <div className="card-body" style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyOrders}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#0d6efd" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white fw-bold">Weekly Users</div>
            <div className="card-body" style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyUsers}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="users" stroke="#198754" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-12 col-xl-8">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white fw-bold">Recent Orders</div>
            <div className="card-body p-0">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>User</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, i) => (
                    <tr key={order.id}>
                      <td>{i + 1}</td>
                      <td>{order.userName}</td>
                      <td>$ {order.totalPrice}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white fw-bold">Top Books</div>
            <div className="card-body">
              {topBooks.map((book) => (
                <div key={book.id} className="d-flex justify-content-between mb-3">
                  <span>{book.title}</span>
                  <span className="badge bg-primary">Sold</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
