# Authenticate Users - Serverless Lambda Project

Proyecto serverless para autenticación de usuarios usando AWS Lambda y API Gateway existente.

## 📋 Requisitos Previos

- Node.js 20.x o superior
- AWS CLI configurado
- Serverless Framework CLI
- Cuenta de AWS con permisos apropiados

## 🚀 Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
npm run copy-env

# 3. Editar .env con tus valores reales
```

## � Despliegue

**Importante:** Configura tu archivo `.env` con los valores correctos antes de desplegar.

```bash
# Desplegar en dev
npm run deploy:dev

# Desplegar en prod
npm run deploy:prod

# Ver información del stack
npm run info:dev
npm run info:prod

# Ver logs
npm run logs
npm run logs:validate

# Eliminar el stack
npm run remove:dev
npm run remove:prod
```

## 📚 Recursos

- [Serverless Framework](https://www.serverless.com/framework/docs)
- [AWS Lambda](https://docs.aws.amazon.com/lambda/)
- [API Gateway](https://docs.aws.amazon.com/apigateway/)

## 📄 Licencia

ISC
