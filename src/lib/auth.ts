export async function checkAuth(): Promise<boolean> {
  try {
    const response = await fetch("/api/auth/check");
    return response.ok;
  } catch {
    return false;
  }
}

export async function getCurrentUser() {
  try {
    const response = await fetch("/api/auth/check");
    if (!response.ok) return null;
    const data = await response.json();
    return data.user;
  } catch {
    return null;
  }
}

export async function logout() {
  try {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/login";
  } catch (error) {
    console.error("Erro ao fazer logout:", error);
  }
}
