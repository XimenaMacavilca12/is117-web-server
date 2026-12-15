const { once } = require('node:events');
const app = require('../index');

let server;
let baseUrl;

beforeAll(async () => {
  // Port 0 lets the operating system choose a free port.
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

afterAll(async () => {
  if (server?.listening) {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
      server.closeAllConnections();
    });
  }
});

test('GET / welcomes the student', async () => {
  const response = await fetch(baseUrl + '/');
  expect(response.status).toBe(200);
  expect(await response.text()).toBe('Hello, IS117! Your web server is working.');
});
