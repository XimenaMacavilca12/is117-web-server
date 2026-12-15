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

test('GET /about explains the server', async () => {
  const response = await fetch(baseUrl + '/about');
  expect(response.status).toBe(200);
  expect(await response.text()).toBe('A web server receives a request and sends a response.');
});

test('GET /missing-page reports a missing page', async () => {
  const response = await fetch(baseUrl + '/missing-page');
  expect(response.status).toBe(404);
  expect(await response.text()).toBe('Page not found.');
});
