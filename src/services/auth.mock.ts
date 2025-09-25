import type { AuthResult } from '../types/auth';

export function loginMock(email: string, password: string): Promise<AuthResult> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!email || !password) {
        return reject(new Error('Email y contraseña son requeridos.'));
      }
      if (!email.includes('@')) {
        return reject(new Error('Formato de email inválido.'));
      }

      resolve({
        token: 'fake-jwt-token-ikusi-123',
        user: { email, name: email.split('@')[0] },
      });
    }, 700);
  });
}
