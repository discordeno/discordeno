/** Types for: https://docs.discord.com/developers/resources/application-identity-profile */

/** https://docs.discord.com/developers/resources/application-identity-profile#application-identity-object-application-identity-structure */
export interface DiscordApplicationIdentity {
  /** The Discord user's ID */
  user_id: string;
  /** The external account provider type */
  provider_type: string;
  /**
   * Provider-specific identifier used to disambiguate identities
   *
   * @remarks
   * Omitted when absent or empty
   */
  provider_id?: string;
  /** The user's ID in the external system */
  provider_issued_user_id: string;
}
