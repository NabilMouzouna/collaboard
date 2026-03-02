/**
 * Logger interface for application logging.
 *
 * Use this instead of `console.log` so that:
 * - Local/dev → logs to console (or file)
 * - AWS/Lambda → logs to CloudWatch
 * - Later → can plug Datadog, Sentry, etc. without changing business code
 *
 * Import the singleton: `import { log } from "@/logging"`
 *
 * @example
 * log.info("board_created", { boardId, userId })
 * log.error("payment_failed", { orderId, code })
 */
export interface Logger {
  /**
   * Normal application events (e.g. board_created, user_signed_in).
   * Use when the operation succeeded and you want traceability.
   */
  info(event: string, data?: Record<string, unknown>): void

  /**
   * Failures and exceptions (e.g. payment_failed, auth_error).
   * Use for errors that need attention or alerting.
   */
  error(event: string, data?: Record<string, unknown>): void

  /**
   * Recoverable or unexpected conditions (e.g. deprecated_api_used, rate_limit_soon).
   * Use when something is wrong but the app can continue.
   */
  warn(event: string, data?: Record<string, unknown>): void

  /**
   * Detailed diagnostics (e.g. request_params, cache_hit).
   * Use for development/troubleshooting; often disabled or reduced in production.
   */
  debug(event: string, data?: Record<string, unknown>): void
}
