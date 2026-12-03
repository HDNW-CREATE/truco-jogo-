/**
 * Endereço do servidor (API + Socket.IO).
 * Vazio = mesmo domínio do site (desenvolvimento local ou servidor que entrega o jogo).
 * Quando o site fica na Vercel e o servidor em outro lugar (Render, Railway...),
 * defina VITE_SERVER_URL, por exemplo: https://truco-servidor.onrender.com
 */
export const SERVER_URL: string = (import.meta.env.VITE_SERVER_URL ?? '').replace(/\/+$/, '');

/** Monta a URL completa de um caminho da API, como "/api/login". */
export function apiUrl(path: string): string {
  return `${SERVER_URL}${path}`;
}
