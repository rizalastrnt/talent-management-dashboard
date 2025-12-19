import { User } from '../types';

export class AuthService {
  private static currentUser: User | null = null;

  static async login(email: string, password: string): Promise<User> {
    // Simulate login delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock authentication - In production, this would validate against backend
    if (email.includes('admin') || email === 'admin@example.com') {
      this.currentUser = {
        id: '1',
        email: email,
        name: 'Admin User',
        role: 'admin',
      };
      return this.currentUser;
    } else if (email.includes('talent') || email === 'talent@example.com') {
      this.currentUser = {
        id: '2',
        email: email,
        name: 'Talent User',
        role: 'talent',
      };
      return this.currentUser;
    }

    throw new Error('Invalid credentials');
  }

  static async logout(): Promise<void> {
    this.currentUser = null;
  }

  static getCurrentUser(): User | null {
    return this.currentUser;
  }

  static isAuthenticated(): boolean {
    return this.currentUser !== null;
  }
}

