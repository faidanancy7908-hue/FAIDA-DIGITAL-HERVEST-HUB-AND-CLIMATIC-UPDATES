module.exports = {
  apps: [
    {
      name: 'faida-backend',
      script: 'server.js',
      cwd: 'c:\\Users\\Personal\\Desktop\\projec\\DIGITAL CLIMATE RESPONSES',
      interpreter: 'node',
      watch: false,
      autorestart: true,
      max_restarts: 50,
      restart_delay: 3000,
      env: {
        NODE_ENV: 'production',
        PORT: 3001
      },
      error_file: 'logs/backend-err.log',
      out_file: 'logs/backend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss'
    },
    {
      name: 'faida-frontend',
      script: 'node_modules/.bin/vite',
      args: '--port 5173',
      cwd: 'c:\\Users\\Personal\\Desktop\\projec\\DIGITAL CLIMATE RESPONSES',
      interpreter: 'none',
      watch: false,
      autorestart: true,
      max_restarts: 50,
      restart_delay: 3000,
      env: {
        NODE_ENV: 'development'
      },
      error_file: 'logs/frontend-err.log',
      out_file: 'logs/frontend-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss'
    }
  ]
};
