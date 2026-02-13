import { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from 'aws-lambda';
import { success, error } from './utils/response';

export const helloWorld = async (
  event: APIGatewayProxyEvent,
  context: Context
): Promise<APIGatewayProxyResult> => {
  try {
    console.log('Evento recibido:', JSON.stringify({ event, context }, null, 2));
    return success(200, { message: '¡Hola Mundo desde TypeScript con arquitectura hexagonal!' });
  } catch (err) {
    console.error('Error en helloWorld:', err);
    return error(500, 'Error interno del servidor');
  }
};
