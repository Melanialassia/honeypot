# Honeypot

Servidor: http://localhost:4000

Método | URL     
----------------      
POST => /api/data   
GET => /admin/logs
GET => /admin/count
GET => /debug
GET  => /reset


Redis
/opt/homebrew/bin/brew services start redis => encender

/opt/homebrew/bin/redis-cli ping => ver si esta encendido

/opt/homebrew/bin/brew services stop redis => detenerlo