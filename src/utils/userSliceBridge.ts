import { login as localLogin, logout as localLogout } from "../devStore";
const localSelectCurrentUser = (state: any) => state.user;

// Types for safety
type LoginFn = typeof localLogin;
type LogoutFn = typeof localLogout;

let login: LoginFn;
let logout: LogoutFn;
let selectCurrentUser: typeof localSelectCurrentUser;

try {
  // @ts-ignore — host might not be available
  const hostSlice = require("host/userSlice");

  login = hostSlice.login || localLogin;
  logout = hostSlice.logout || localLogout;
  selectCurrentUser = hostSlice.selectCurrentUser || localSelectCurrentUser;
} catch {
  login = localLogin;
  logout = localLogout;
  selectCurrentUser = localSelectCurrentUser;
}

export { login, logout, selectCurrentUser };
