const os = require("os");

exports.getHealth = (req, res) => {
  const healthData = {
    status: "ok",
    service: "Notely API",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),

    system: {
      platform: os.platform(),
      arch: os.arch(),
      cpuCores: os.cpus().length,
      loadAvg: os.loadavg(),
    },

    memory: {
      total: os.totalmem(),
      free: os.freemem(),
      process: process.memoryUsage(),
    },

    node: {
      version: process.version,
      env: process.env.NODE_ENV || "development",
    }
  };

  res.status(200).json(healthData);
};