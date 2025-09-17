'use-client'
import Cookies from 'js-cookie'

export function getToken(): string | undefined {
  return Cookies.get('token');
}

export function setToken(token: string): void {
  Cookies.set('token', token, { expires: 7 }); // expires in 7 days
}

export function removeToken(): void {
  Cookies.remove('token');
}