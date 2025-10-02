declare module "host/validations" {
  export function validateEmail(email: string): string | null;
  export function validatePassword(password: string): string | null;
}
declare module "host/userSlice" {
  export interface User {
    id: number;
    name: string;
    email: string;
    role: "admin" | "user";
  }

  export interface UserState {
    currentUser: User | null;
    users: User[];
  }

  export const login: (user: User) => { type: string; payload: User };
  export const logout: () => { type: string };
  export const setUsers: (users: User[]) => { type: string; payload: User[] };
  export const addUser: (user: User) => { type: string; payload: User };
  export const selectCurrentUser: (state: any) => User | null;
  export const selectUsers: (state: any) => User[];

  const reducer: (state: UserState | undefined, action: any) => UserState;
  export default reducer;
}

