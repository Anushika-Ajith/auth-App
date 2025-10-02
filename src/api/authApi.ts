import { User } from "host/userSlice"; 

const USERS: (User & { password: string })[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "admin", password: "Admin@123" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "user", password: "User@123" },
];

export async function loginApi(email: string, password: string): Promise<User | null> {

  await new Promise((resolve) => setTimeout(resolve, 500));

  const user = USERS.find((u) => u.email === email && u.password === password);
  if (!user) return null;

  const { password: _, ...safeUser } = user;
  return safeUser;
}
