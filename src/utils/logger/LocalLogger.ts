import type { Logger } from './Logger'

export class LocalLogger implements Logger {
  private format(level: string, event: string, data?: Record<string, unknown>) {
    return JSON.stringify({
      level,
      event,
      ...data,
      timestamp: new Date().toISOString(),
    })
  }

  info(event: string, data?: Record<string, unknown>) {
    console.log(this.format('info', event, data))
  }

  error(event: string, data?: Record<string, unknown>) {
    console.error(this.format('error', event, data))
  }

  warn(event: string, data?: Record<string, unknown>) {
    console.warn(this.format('warn', event, data))
  }

  debug(event: string, data?: Record<string, unknown>) {
    console.debug(this.format('debug', event, data))
  }
}
