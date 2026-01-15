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

    if (url.pathname === '/feed') {
      throw new Error('Could not fetch the feed');
    }

    if (url.pathname === '/greet') {
      return new Response(Bun.file("./greetings.txt"));
    }

    return new Response("Not Found", { status: 404 });
  },
  error (error) {
    return new Response(`<pre>${error}</pre> \n ${error.stack}`, {
      status: 500,
      headers: {
        "Content-Type": "text/html"
      }
    });
  }
});

console.log(`Listening on PORT http://localhost:${server.port}`);
