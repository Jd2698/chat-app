# Chat App

Este proyecto es un ejemplo de uso de sockets, implementando un chat donde los usuarios se identifican con su nombre y los mensajes se almacenan en una base de datos SQLite para asegurar la persistencia de los datos.

## Tecnologías

- **Socket.io**: Para la comunicación en tiempo real entre el cliente y el servidor.
- **Prisma**: ORM para interactuar con la base de datos SQLite.

# Dev

- Instalar dependencias `npm install`
- Crear el .env tomando como referencia el .env.example `cp .env.example .env`
- Crear y sincronizar la base de datos `npx prisma db push`
- Correr proyecto `npm run start:dev`, por defecto en el puerto 3000

![image showing app](public/app.jpg)
