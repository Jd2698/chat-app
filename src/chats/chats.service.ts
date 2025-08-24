import { Injectable } from '@nestjs/common';
import { Message } from 'generated/prisma';
import { PrismaService } from 'src/prisma/prisma.service';

interface Client {
  id: string;
  name: string;
}

@Injectable()
export class ChatsService {
  constructor(private readonly prismaService: PrismaService) {}

  private clients: Record<string, Client> = {};

  onClientConnected(client: Client) {
    this.clients[client.id] = client;
  }

  onClientDisconnected(id: string) {
    delete this.clients[id];
  }

  getClients(): Client[] {
    return Object.values(this.clients);
  }

  getMessages(): Promise<Message[]> {
    return this.prismaService.message.findMany();
  }

  createMessage(userName: string, message: string): Promise<Message> {
    return this.prismaService.message.create({
      data: { userName, content: message },
    });
  }
}
