// Obtener la URL de la API dinámicamente según la máquina donde se ejecute la app
const envUrl = (import.meta as any).env?.VITE_API_URL;
const defaultHost = typeof window !== 'undefined' && window.location.hostname ? window.location.hostname : 'localhost';
export const API_URL = envUrl || `http://${defaultHost}:3000/api`;

export async function peticionApi(endpoint: string, opciones: RequestInit = {}) {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...((opciones.headers as Record<string, string>) || {}),
  };

  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...opciones,
      headers,
    });

    const data = await res.json();
    if (!res.ok) {
      if (res.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
      }
      throw new Error(data.error || 'Ocurrió un error en el servidor');
    }
    return data;
  } catch (err: any) {
    if (err.message === 'Failed to fetch' || err.name === 'TypeError') {
      throw new Error(`No se pudo conectar con el servidor Backend en ${API_URL}. Verifica que esté iniciado.`);
    }
    throw err;
  }
}

export function guardarSesion(token: string, usuario: any) {
  localStorage.setItem('token', token);
  localStorage.setItem('usuario', JSON.stringify(usuario));
}

export function obtenerUsuarioActual(): any | null {
  const userStr = localStorage.getItem('usuario');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

export function cerrarSesion() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
}
