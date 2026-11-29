const http = require("node:http");
const calculateTotal = require("./app");

const PORT = Number(process.env.PORT) || 3000;
const APP_VERSION =
  process.env.APP_VERSION || require("../package.json").version;
const APP_ENV = process.env.APP_ENV || "development";
const WELCOME_MESSAGE =
  process.env.WELCOME_MESSAGE || "Welcome to ShopEasy Lite!";

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");

  res.setHeader("Content-Type", "application/json");

  // Health check endpoint
  if (url.pathname === "/health") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        status: "healthy",
        version: APP_VERSION
      })
    );
    return;
  }

  // Calculate total endpoint
  if (url.pathname === "/total") {
    const price = Number(url.searchParams.get("price"));
    const quantity = Number(url.searchParams.get("quantity"));

    if (
      !Number.isFinite(price) ||
      !Number.isFinite(quantity) ||
      price < 0 ||
      quantity < 0
    ) {
      res.writeHead(400);
      res.end(
        JSON.stringify({
          error: "Invalid price or quantity"
        })
      );
      return;
    }

    res.writeHead(200);
    res.end(
      JSON.stringify({
        price,
        quantity,
        total: calculateTotal(price, quantity)
      })
    );
    return;
  }

  // Application information
  res.writeHead(200);
  res.end(
    JSON.stringify({
      application: "ShopEasy Lite",
      version: APP_VERSION,
      environment: APP_ENV,
      message: WELCOME_MESSAGE
    })
  );
});

// Start server
server.listen(PORT, "0.0.0.0", () => {
  console.log(
    `ShopEasy Lite ${APP_VERSION} running in ${APP_ENV} on port ${PORT}`
  );
});