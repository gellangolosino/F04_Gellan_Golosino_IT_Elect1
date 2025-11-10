let users = [];

export const registerUser = (email, password) => {
  const exists = users.find(u => u.email === email);
  if (exists) return false;
  users.push({ email, password });
  return true;
};

export const loginUser = (email, password) => {
  return users.find(u => u.email === email && u.password === password);
};