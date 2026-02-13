import { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from 'aws-lambda';
import { handleError } from '../utils/errorHandler';
import { UserController } from './infrastructure/controllers/UserController';
import { RegisterUser } from './application/useCases/RegisterUser';
import { UserRepositoryAdapter } from './infrastructure/adapters/UserRepositoryAdapter';

export const registerUser = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    const userRepository = new UserRepositoryAdapter();
    const registerUserUseCase = new RegisterUser(userRepository);
    const userController = new UserController(registerUserUseCase);
    console.log('Registrando usuario:', JSON.stringify({ event, context }, null, 2));
    return await userController.register(event);
  } catch (err) {
    return handleError(err, 'registerUser handler');
  }
};
