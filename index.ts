const server = Bun.serve({
  port: 3000,
  fetch (req) {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return new Response("Hello World!");
    }

    if (url.pathname === '/about') {
      return new Response("About Page");
    }

    return new Response("Not Found", { status: 404 });
  }
});

console.log(`Listening on PORT http://localhost:${server.port}`);
