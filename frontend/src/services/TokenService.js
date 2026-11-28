const TOKEN_KEY = "accessToken";
const USER_KEY = "usuario";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getUser = () => {
  try {
    const user = JSON.parse(localStorage.getItem(USER_KEY));
    return getToken() &&
      user?.id &&
      ["instructor", "estudiante"].includes(user.rol)
      ? user
      : null;
  } catch {
    return null;
  }
};
export const setSession = ({ accessToken, usuario }) => {
  localStorage.setItem(TOKEN_KEY, accessToken);
  localStorage.setItem(USER_KEY, JSON.stringify(usuario));
};
export const setUser = (user) =>
  localStorage.setItem(USER_KEY, JSON.stringify(user));
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};
