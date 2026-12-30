/** Types for: https://docs.discord.com/developers/resources/user */

import type { BigString } from '../shared.js';

/** https://docs.discord.com/developers/resources/user#get-current-user-guilds-query-string-params */
export interface GetUserGuilds {
  /** Get guilds before this guild ID */
  before?: BigString;
  /** Get guilds after this guild ID */
  after?: BigString;
  /**
   * Maximum number of entries to return
   *
   * @remarks
   * Between 1-200.
   *
   * @default 200
   */
  limit?: number;
  /**
   * Only return guilds in this shard (`0` to `max_concurrency - 1`)
   *
   * @remarks
   * Only required when using large bot sharding.
   */
  shard?: number;
  /**
   * Include approximate member and presence counts in response
   *
   * @default false
   */
  withCounts?: boolean;
}

/** https://docs.discord.com/developers/resources/user#create-group-dm-json-params */
export interface CreateGroupDmOptions {
  /** Access tokens of users that have granted your app the `gdm.join` scope */
  accessTokens: string[];
  /** A mapping of user ids to their respective nicknames */
  nicks: Record<string, string>;
}
