import { User, CreateUserDto, UserProps } from '../../domain/User';
import { IUserRepository } from '../../ports/UserRepositoryPort';
import { DomainError } from '../../../utils/errorHandler';

export class RegisterUser {
  constructor(
    private readonly userRepository: IUserRepository
  ) {}

  async execute(dto: CreateUserDto): Promise<Omit<UserProps, 'password'>> {
    const emailExists = await this.userRepository.existsByEmail(dto.email);
    if (emailExists) throw new DomainError('El email ya está registrado');

    const user = User.create(dto);
    const savedUser = await this.userRepository.save(user);

    return savedUser.toJSON();
  }
}
