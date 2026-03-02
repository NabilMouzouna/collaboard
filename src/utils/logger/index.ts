import type { Logger } from './Logger'
import { AwsLogger } from './AwsLogger'
import { LocalLogger } from './LocalLogger'

function createLogger(): Logger {
  const isProd =
    (typeof import.meta !== 'undefined' && import.meta.env?.MODE === 'production') ||
    (typeof process !== 'undefined' && process.env?.NODE_ENV === 'production') ||
    (typeof process !== 'undefined' && process.env?.AWS_LAMBDA_FUNCTION_NAME != null)

  return isProd ? new AwsLogger() : new LocalLogger()
}

export const log = createLogger()
export type { Logger } from './Logger'
export { LocalLogger } from './LocalLogger'
export { AwsLogger } from './AwsLogger'
