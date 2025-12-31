module.exports = {
  apps: [
    {
      name: "makncuc",                     // Application name
      script: "node_modules/next/dist/bin/next", // Run Next.js directly
      args: "start -p 3148",             // Start command and port
      cwd: "/rvdata/rvapps/makncuc",       // Absolute project path
      env: {
        NODE_ENV: "production",          // Always production mode
        PORT: 3148,                      // Default port (can override in env file)
      },
      env_file: "/rvdata/rvtools/env-files/makncuc.env", // External env file
      autorestart: true,                 // Auto restart on crash
      watch: false,                      // Disable watching (saves CPU)
      max_memory_restart: "500M",        // Restart if memory > 500MB
      time: true,                        // Adds timestamp in logs
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      error_file: "/rvdata/logs/makncuc-error.log",
      out_file: "/rvdata/logs/makncuc-out.log",
      merge_logs: true,
    },
  ],
};