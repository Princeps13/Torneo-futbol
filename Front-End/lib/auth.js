// Sistema de autenticación con localStorage

export function login(email, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]")
  const user = users.find((u) => u.email === email && u.password === password)

  if (user) {
    const userSession = { id: user.id, email: user.email, name: user.name }
    localStorage.setItem("currentUser", JSON.stringify(userSession))
    return { success: true, user: userSession }
  }

  return { success: false, error: "Credenciales incorrectas" }
}

export function register(name, email, password) {
  const users = JSON.parse(localStorage.getItem("users") || "[]")

  if (users.find((u) => u.email === email)) {
    return { success: false, error: "El email ya está registrado" }
  }

  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  localStorage.setItem("users", JSON.stringify(users))

  const userSession = { id: newUser.id, email: newUser.email, name: newUser.name }
  localStorage.setItem("currentUser", JSON.stringify(userSession))

  return { success: true, user: userSession }
}

export function logout() {
  localStorage.removeItem("currentUser")
}

export function getCurrentUser() {
  if (typeof window === "undefined") return null
  const user = localStorage.getItem("currentUser")
  return user ? JSON.parse(user) : null
}

export function isAuthenticated() {
  return getCurrentUser() !== null
}
