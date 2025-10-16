const storeSession = (key, value) => {
  return sessionStorage.setItem(key, value);
};

const lookInSession = (key) => {
  return sessionStorage.getItem(key);
};

const removeSession = (key) => {
  return sessionStorage.removeItem(key);
};

const logoutUser = () => {
  sessionStorage.clear();
};

export { storeSession, lookInSession, removeSession, logoutUser };
