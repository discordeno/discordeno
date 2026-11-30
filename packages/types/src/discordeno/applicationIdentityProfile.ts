/** Types for: https://docs.discord.com/developers/resources/application-identity-profile */

import type { DiscordProfileData } from '../discord/applicationIdentityProfile.js';
import type { Camelize } from '../shared.js';

/** https://docs.discord.com/developers/resources/application-identity-profile#update-application-identity-profile */
export interface UpdateApplicationIdentityProfile {
  /**
   * The user's username in your system
   *
   * @remarks
   * Maximum 1024 characters.
   */
  username?: string;
  /**
   * The profile data to update
   *
   * @remarks
   * Maximum 10 KB when serialized.
   *
   * The `data` field is fully replaced on every PATCH. If you include `data` in your request body, the entire previous data payload is overwritten and any fields you omit are lost.
   * Always send the complete set of data you want stored. If you omit `data` from the request body entirely, existing data is left untouched.
   */
  data?: Camelize<DiscordProfileData>;
}

/** https://docs.discord.com/developers/resources/application-identity-profile#delete-application-identity */
export interface DeleteApplicationIdentityProfile {
  /** Provider-specific identifier used to disambiguate matching provider type and provider-issued user ID */
  providerId?: string;
}
