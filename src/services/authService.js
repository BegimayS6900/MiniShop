
const USERS_KEY = "registeredUsers";

const getRegisteredUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
};

// Регистрация пользователя
export const registerUser = async (userData) => {
  const users = getRegisteredUsers();

  const username = userData.username.trim();

  const exists = users.some(
    (user) => user.username.toLowerCase() === username.toLowerCase()
  );

  if (exists) {
    throw new Error("Такой username уже зарегистрирован");
  }

  const newUser = {
    id: Date.now(),
    firstName: userData.firstName,
    lastName: userData.lastName,
    username,
    password: userData.password,
    email: userData.email || "",
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return newUser;
};

// Вход пользователя
export const loginUser = async (username, password) => {
  const users = getRegisteredUsers();

  const user = users.find(
    (item) =>
      item.username.toLowerCase() === username.trim().toLowerCase() &&
      item.password === password
  );

  if (!user) {
    throw new Error("Неверный username или пароль");
  }

  return {
    id: user.id,
    username: user.username,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    accessToken: `demo-token-${user.id}`,
  };
};
