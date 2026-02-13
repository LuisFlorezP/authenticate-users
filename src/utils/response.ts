import { APIGatewayProxyResult } from 'aws-lambda';

interface ErrorDetails {
    message: string;
    details?: string;
}

interface ResponseBody {
  success: boolean;
  data?: any;
  error?: ErrorDetails;
}

export const successResponse = (statusCode: number = 200, data: any): APIGatewayProxyResult => {
  return {
    statusCode,
    body: JSON.stringify({
      success: true,
      data
    } as ResponseBody)
  };
};

export const errorResponse = (
  statusCode: number = 500, 
  message: string = 'Error interno del servidor', 
  details?: string
): APIGatewayProxyResult => {
  const responseBody: ResponseBody = {
    success: false,
    error: {
      message
    }
  };

  if (details) responseBody.error!.details = details;

  return {
    statusCode,
    body: JSON.stringify(responseBody)
  };
};

export const success = successResponse;
export const error = errorResponse;
