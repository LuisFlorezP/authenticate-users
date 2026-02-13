import { ValidationError } from '../../utils/errorHandler';

export interface UserProps {
  id: string;
  email: string;
  password: string;
  name: string;
  createdAt: string;
}

export interface CreateUserDto {
  email: string;
  password: string;
  name: string;
}

export class User {
  public readonly id: string;
  public readonly email: string;
  public readonly password: string;
  public readonly name: string;
  public readonly createdAt: string;

  constructor({ id, email, password, name, createdAt }: UserProps) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.name = name;
    this.createdAt = createdAt || new Date().toISOString();
  }

  static create({ email, password, name }: CreateUserDto): User {
    if (!email || !password || !name) throw new ValidationError('Email, password y name son requeridos');
    if (!this.isValidEmail(email)) throw new ValidationError('Email inválido');
    if (password.length < 6) throw new ValidationError('La contraseña debe tener al menos 6 caracteres');

    return new User({
      id: this.generateId(),
      email: email.toLowerCase(),
      password,
      name,
      createdAt: new Date().toISOString()
    });
  }

  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  toJSON(): Omit<UserProps, 'password'> {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      createdAt: this.createdAt
    };
  }
}
