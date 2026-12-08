const newApiAllowedHosts = String(process.env.NEW_API_ALLOWED_HOSTS || '').trim()

if (!newApiAllowedHosts) {
  throw new Error('NEW_API_ALLOWED_HOSTS must be configured before starting production services')
}

const common = {
  cwd: '/home/ugaws/manju-web',
  interpreter: 'node',
  exec_mode: 'fork',
  instances: 1,
  autorestart: true,
  watch: false,
  time: true,
  log_date_format: 'YYYY-MM-DD HH:mm:ss.SSS Z',
  max_restarts: 20,
  restart_delay: 3000,
  env: {
    NODE_ENV: 'production'
  }
}

module.exports = {
  apps: [
    {
      ...common,
      name: 'manju-media-proxy',
      script: 'server/mediaProxyServer.mjs',
      env: {
        ...common.env,
        MEDIA_PROXY_HOST: '127.0.0.1',
        MEDIA_PROXY_PORT: '8787',
        MEDIA_PROXY_ALLOWED_HOSTS: 'volces.com',
        MEDIA_PROXY_ALLOWED_PROTOCOLS: 'https'
      }
    },
    {
      ...common,
      name: 'manju-new-api-proxy',
      script: 'server/newApiProxyServer.mjs',
      env: {
        ...common.env,
        NEW_API_PROXY_HOST: '127.0.0.1',
        NEW_API_PROXY_PORT: '8788',
        NEW_API_ALLOW_PRIVATE_HOSTS: 'false',
        NEW_API_ALLOWED_HOSTS: process.env.NEW_API_ALLOWED_HOSTS || ''
      }
    },
    {
      ...common,
      name: 'manju-tos-proxy',
      script: 'server/tosProxyServer.mjs',
      env: {
        ...common.env,
        TOS_PROXY_HOST: '127.0.0.1',
        TOS_PROXY_PORT: '8789'
      }
    },
    {
      ...common,
      name: 'manju-relay-proxy',
      script: 'server/relayProxyServer.mjs',
      env: {
        ...common.env,
        RELAY_PROXY_HOST: '127.0.0.1',
        RELAY_PROXY_PORT: '8790'
      }
    }
  ]
}
