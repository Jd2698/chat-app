import { OnModuleInit } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

import { ChatsService } from './chats.service';

@WebSocketGateway()
export class ChatsGateway implements OnModuleInit {
  @WebSocketServer()
  server: Server;
  constructor(private readonly chatsService: ChatsService) {}

  onModuleInit() {
    this.server.on('connection', async (socket: Socket) => {
      const { name } = socket.handshake.auth;

      if (!name) {
        socket.disconnect();
        return;
      }

      // mandar al cliente los usuarios conectados
      this.chatsService.onClientConnected({ id: socket.id, name: name });
      this.server.emit('on-clients-changed', this.chatsService.getClients());

      try {
        // mandar al cliente todos los mensajes
        const messages = await this.chatsService.getMessages();

        for (const message of messages) {
          socket.emit('on-message', {
            name: message.userName,
            message: message.content,
          });
        }
      } catch (err) {
        console.log('Error al obtener los mensajes: ', err);
      }

      // actualizar los usuarios del lado del cliente cuando uno se desconecte
      socket.on('disconnect', () => {
        this.chatsService.onClientDisconnected(socket.id);
        this.server.emit('on-clients-changed', this.chatsService.getClients());
      });
    });
  }

  @SubscribeMessage('send-message')
  async handleMessage(
    @MessageBody() message: string,
    @ConnectedSocket() client: Socket,
  ) {
    const { name } = client.handshake.auth;

    try {
      const { userName, content } = await this.chatsService.createMessage(
        name,
        message,
      );

      this.server.emit('on-message', {
        name: userName,
        message: content,
      });
    } catch (err) {
      console.log('Error al guardar el mensaje: ', err);
    }
  }
}
