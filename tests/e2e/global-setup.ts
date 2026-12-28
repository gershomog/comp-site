import { createServer } from 'node:net';
import { SMTP_PORT } from './smtp-port';

/** A pretend mail server that accepts everything, so the forms are tested all the way without sending real email. */
export default async function globalSetup() {
  const server = createServer((socket) => {
    let inMessage = false;
    let pending = '';
    socket.on('error', () => {});
    socket.on('data', (chunk) => {
      pending += chunk.toString('latin1');
      const lines = pending.split('\r\n');
      pending = lines.pop()!;
      for (const line of lines) {
        if (inMessage) {
          if (line !== '.') continue;
          inMessage = false;
          socket.write('250 Accepted\r\n');
        } else if (/^DATA/i.test(line)) {
          inMessage = true;
          socket.write('354 Go ahead\r\n');
        } else if (/^QUIT/i.test(line)) socket.end('221 Bye\r\n');
        else socket.write('250 OK\r\n');
      }
    });
    socket.write('220 Test mail server\r\n');
  });
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(SMTP_PORT, '127.0.0.1', resolve);
  });
  return () => {
    server.close();
  };
}
