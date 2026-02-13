import { IUserRepository } from '../../ports/UserRepositoryPort';
import { User } from '../../domain/User';

export class UserRepositoryAdapter implements IUserRepository {
  private users: User[] = [];

  async save(user: User): Promise<User> {
    const existingIndex = this.users.findIndex(u => u.id === user.id);
    
    if (existingIndex !== -1) this.users[existingIndex] = user;
    else this.users.push(user);
    
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    return user || null;
  }

  async findById(id: string): Promise<User | null> {
    const user = this.users.find(u => u.id === id);
    return user || null;
  }

  async findAll(): Promise<User[]> {
    return [...this.users];
  }

  async existsByEmail(email: string): Promise<boolean> {
    return this.users.some(u => u.email.toLowerCase() === email.toLowerCase());
  }
}
