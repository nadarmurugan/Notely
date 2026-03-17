const app = require("./app");
const logger = require("./utils/logger");

const PORT = process.env.PORT || 5000;

/*
--------------------------------
Start Server
--------------------------------
*/
const server = app.listen(PORT, () => {

  logger.info({
    message: `Notely API server running`,
    port: PORT,
    env: process.env.NODE_ENV || "development"
  });

});


/*
--------------------------------
Server Error Handling
--------------------------------
*/
server.on("error", (error) => {

  logger.error({
    message: "Server failed to start",
    error
  });

  process.exit(1);

});


/*
--------------------------------
Graceful Shutdown
--------------------------------
*/
const shutdown = (signal) => {

  logger.info({
    message: `Received ${signal}. Shutting down server...`
  });

  server.close(() => {

    logger.info({
      message: "HTTP server closed"
    });

    process.exit(0);

  });

};


/*
--------------------------------
Process Signals
--------------------------------
*/
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);