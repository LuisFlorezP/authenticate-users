import { APIGatewayProxyResult } from 'aws-lambda';
import { error } from './response';

export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainError';
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export const handleError = (err: unknown, context: string = ''): APIGatewayProxyResult => {
  const logPrefix = context ? `[${context}]` : '';
  
  console.error(`${logPrefix} Error:`, err);

  if (err instanceof Error) {
    const errorMessage = err.message;

    if (err instanceof ValidationError) return error(400, errorMessage);
    if (err instanceof DomainError) return error(400, errorMessage);
    return error(500, 'Error interno del servidor', errorMessage);
  }

  return error(500, 'Error interno del servidor');
};
