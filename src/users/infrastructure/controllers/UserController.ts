import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { RegisterUser } from '../../application/useCases/RegisterUser';
import { success, error } from '../../../utils/response';
import { handleError } from '../../../utils/errorHandler';
import { CreateUserDto } from '../../domain/User';

export class UserController {
  constructor(
    private readonly registerUserUseCase: RegisterUser,
  ) {}

  async register(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
    try {
      if (!event.body) return error(400, 'Body es requerido');

      const body: CreateUserDto = typeof event.body === 'string' 
        ? JSON.parse(event.body) 
        : event.body;

      const { email, password, name } = body;

      if (!email || !password || !name) return error(400, 'Email, password y name son requeridos');

      const user = await this.registerUserUseCase.execute({ email, password, name });

      return success(201, {
        message: 'Usuario registrado exitosamente',
        user
      });

    } catch (err) {
      return handleError(err, 'UserController.register');
    }
  }
}
