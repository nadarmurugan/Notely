const format = (level, message) => {

  return JSON.stringify({
    level,
    message,
    timestamp: new Date().toISOString(),
  });

};

const logger = {

  info(data) {
    console.log(format("INFO", data));
  },

  warn(data) {
    console.warn(format("WARN", data));
  },

  error(data) {
    console.error(format("ERROR", data));
  },

  debug(data) {
    if (process.env.NODE_ENV !== "production") {
      console.log(format("DEBUG", data));
    }
  }

};

module.exports = logger;