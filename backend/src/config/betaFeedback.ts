/**
 * Central configuration for the temporary Website Experience Beta Feedback feature.
 * To enable/disable, set process.env.ENABLE_BETA_FEEDBACK="true"|"false" or edit `enabled` here.
 */
export const BETA_FEEDBACK_CONFIG = {
  // Enabled by default for beta testing phase; can be turned off anytime
  enabled: process.env.ENABLE_BETA_FEEDBACK !== "false",
  maxMessageLength: 100,
};

