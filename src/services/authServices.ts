const API_URL = "http://localhost:4000";

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: "admin" | "user";
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

const generateMockToken = (user: User): string => {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  return btoa(JSON.stringify(payload));
};

const decodeMockToken = (token: string) => {
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
};

const isTokenExpired = (token: string) => {
  const decoded = decodeMockToken(token);
  if (!decoded || !decoded.exp) return true;
  return Date.now() > decoded.exp;
};

export const authService = {
  register: async (userData: Omit<User, "id" | "role" | "createdAt">): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/users?email=${userData.email}`);
    const existingUsers: User[] = await response.json();

    if (existingUsers.length > 0) {
      throw new Error("User with this email already exists");
    }

    const newUser: Omit<User, "id"> = {
      ...userData,
      role: "user",
      createdAt: new Date().toISOString(),
    };

    const createResponse = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    const user: User = await createResponse.json();
    const token = generateMockToken(user);

    localStorage.setItem("token", token);
    localStorage.setItem(
      "user",
      JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role })
    );

    return { user, token };
  },

  login: async (email: string): Promise<AuthResponse> => {
    const response = await fetch(`${API_URL}/users?email=${email}`);
    const users: User[] = await response.json();

    if (users.length === 0) {
      throw new Error("Invalid email or password");
    }

    const user = users[0];
    const token = generateMockToken(user);

    localStorage.setItem("token", token);
    localStorage.setItem(
      "user",
      JSON.stringify({ id: user.id, name: user.name, email: user.email, role: user.role })
    );

    return { user, token };
  },

  logout: (): void => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken: (): string | null => {
    return localStorage.getItem("token");
  },

  isAuthenticated: (): boolean => {
    const token = authService.getToken();
    if (!token) return false;
    if (isTokenExpired(token)) {
      authService.logout();
      return false;
    }
    return true;
  },

  hasRole: (role: "admin" | "user"): boolean => {
    const user = authService.getCurrentUser();
    return !!user && user.role === role;
  },

  isAdmin: (): boolean => {
    return authService.hasRole("admin");
  },

  updateProfile: async (
    userId: number,
    userData: Partial<Omit<User, "id" | "password" | "createdAt">>
  ): Promise<User> => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: "PATCH",
      headers: getAuthHeaders(),
      body: JSON.stringify(userData),
    });

    const updatedUser: User = await response.json();

    localStorage.setItem(
      "user",
      JSON.stringify({
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      })
    );

    return updatedUser;
  },
};

export const getAuthHeaders = (): { "Content-Type": string; Authorization: string } => {
  const token = authService.getToken();
  return {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  };
};
