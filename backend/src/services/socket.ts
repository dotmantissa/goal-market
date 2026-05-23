import { Server as HttpServer } from "node:http";
import { Server } from "socket.io";

let io: Server | null = null;

export function initSocket(httpServer: HttpServer) {
  io = new Server(httpServer, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    socket.on("subscribe:market", ({ marketId }: { marketId: number }) => {
      socket.join(`market:${marketId}`);
    });

    socket.on("subscribe:match", ({ matchId }: { matchId: string }) => {
      socket.join(`match:${matchId}`);
    });
  });

  return io;
}

export function getSocket() {
  return io;
}

export function emitSocket(event: string, payload: unknown) {
  io?.emit(event, payload);
}
