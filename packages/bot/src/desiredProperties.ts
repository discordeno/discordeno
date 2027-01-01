import type { RecursivePartial } from '@discordeno/types';
import type { Collection } from '@discordeno/utils';
import type { Bot } from './bot.js';
import type { TransformerInformations } from './transformers.js';

/**
 * The key that holds the name of the transformer in {@link Transformed}.
 *
 * @remarks
 * This is exported as a type because it does not exist at runtime.
 *
 * @private This is subject to breaking changes without notice.
 */
declare const TransformerSymbol: unique symbol;

export type { TransformerSymbol };

/**
 * The base of all the objects that support desired properties.
 *
 * @private This is subject to breaking changes without notice.
 */
export interface Transformed<TKey extends keyof TransformerInformations> {
  /**
   * The name of the transformer of this object, used to find its desired properties.
   *
   * @remarks
   * This only exists in the types, the objects do not have it.
   */
  [TransformerSymbol]?: TKey;
}

/**
 * All the objects that support desired properties.
 *
 * @private This is subject to breaking changes at any time.
 */
type TransformersObjects = CheckTransformerKeys<{
  [K in keyof TransformerInformations]: TransformerInformations[K]['transformed'];
}>;

/** Gives a type error when an object does not extend {@link Transformed} with the name of its transformer, as its desired properties would be ignored. */
type CheckTransformerKeys<T extends { [K in keyof T]: Transformed<K & keyof TransformerInformations> }> = T;

/**
 * Metadata for typescript to create the correct types for desired properties
 *
 * @private This is subject to breaking changes without notices
 */
export const transformersDesiredPropertiesMetadata = {
  channel: {
    dependencies: {
      archived: ['toggles'],
      invitable: ['toggles'],
      locked: ['toggles'],
      nsfw: ['toggles'],
      newlyCreated: ['toggles'],
      managed: ['toggles'],
    },
    alwaysPresents: ['toggles', 'internalOverwrites', 'internalThreadMetadata'],
  },

  guild: {
    dependencies: {
      threads: ['channels'],
      features: ['toggles'],
    },
    alwaysPresents: [],
  },

  interaction: {
    dependencies: {
      respond: ['type', 'token', 'id'],
      sendFollowupMessage: ['token'],
      edit: ['type', 'token', 'id'],
      deferEdit: ['type', 'token', 'id'],
      defer: ['type', 'token', 'id'],
      delete: ['type', 'token'],
    },
    alwaysPresents: ['bot', 'acknowledged'],
  },

  member: {
    dependencies: {
      deaf: ['toggles'],
      mute: ['toggles'],
      pending: ['toggles'],
      flags: ['toggles'],
      didRejoin: ['toggles'],
      startedOnboarding: ['toggles'],
      bypassesVerification: ['toggles'],
      completedOnboarding: ['toggles'],
    },
    alwaysPresents: [],
  },

  message: {
    dependencies: {
      crossposted: ['flags'],
      ephemeral: ['flags'],
      failedToMentionSomeRolesInThread: ['flags'],
      hasThread: ['flags'],
      isCrosspost: ['flags'],
      loading: ['flags'],
      mentionedUserIds: ['mentions'],
      mentionEveryone: ['bitfield'],
      pinned: ['bitfield'],
      sourceMessageDeleted: ['flags'],
      suppressEmbeds: ['flags'],
      suppressNotifications: ['flags'],
      timestamp: ['id'],
      tts: ['bitfield'],
      urgent: ['flags'],
    },
    alwaysPresents: ['bitfield', 'flags'],
  },

  role: {
    dependencies: {
      hoist: ['toggles'],
      managed: ['toggles'],
      mentionable: ['toggles'],
      premiumSubscriber: ['toggles'],
      availableForPurchase: ['toggles'],
      guildConnections: ['toggles'],
    },
    alwaysPresents: ['internalTags'],
  },

  user: {
    dependencies: {
      tag: ['username', 'discriminator'],
      bot: ['toggles'],
      system: ['toggles'],
      mfaEnabled: ['toggles'],
      verified: ['toggles'],
      avatarUrl: ['avatar', 'id'],
      displayName: ['username', 'globalName'],
      defaultAvatarUrl: ['id', 'discriminator'],
      displayAvatarUrl: ['avatar', 'id', 'discriminator'],
      createdTimestamp: ['id'],
    },
    alwaysPresents: [],
  },

  emoji: {
    dependencies: {
      animated: ['toggles'],
      available: ['toggles'],
      managed: ['toggles'],
      requireColons: ['toggles'],
    },
    alwaysPresents: ['toggles'],
  },
} as const satisfies DesiredPropertiesMetadata;

/**
 * Metadata for typescript to create the correct types for desired properties
 *
 * @private This is subject to breaking changes without notices
 */
type TransformersDesiredPropertiesMetadata = CompleteByKeys<
  typeof transformersDesiredPropertiesMetadata,
  keyof DesiredPropertiesMetadata,
  { dependencies: {}; alwaysPresents: [] }
>;

/**
 * Create a complete desired properties object, filling in the properties that are not specified.
 *
 * @param desiredProperties - The desired properties to set.
 * @param behavior - The behavior to use for undesired properties. This is only used for the types, it has no effect at runtime.
 * @param defaultValue - The value to use for the properties that are not specified. Setting this to `true` is not recommended.
 * @returns The complete desired properties object.
 */
export function createDesiredPropertiesObject<
  T extends RecursivePartial<BaseTransformersDesiredProperties>,
  TBehavior extends DesiredPropertiesBehavior | undefined = undefined,
  TDefault extends boolean = false,
>(desiredProperties: T, behavior?: TBehavior, defaultValue: TDefault = false as TDefault): CompleteDesiredProperties<T, TBehavior, TDefault> {
  return {
    activity: {
      name: defaultValue,
      type: defaultValue,
      url: defaultValue,
      createdAt: defaultValue,
      timestamps: defaultValue,
      applicationId: defaultValue,
      statusDisplayType: defaultValue,
      details: defaultValue,
      detailsUrl: defaultValue,
      state: defaultValue,
      stateUrl: defaultValue,
      emoji: defaultValue,
      party: defaultValue,
      assets: defaultValue,
      secrets: defaultValue,
      instance: defaultValue,
      flags: defaultValue,
      buttons: defaultValue,
      ...desiredProperties.activity,
    },
    activityAssets: {
      largeImage: defaultValue,
      largeText: defaultValue,
      largeUrl: defaultValue,
      smallImage: defaultValue,
      smallText: defaultValue,
      smallUrl: defaultValue,
      inviteCoverImage: defaultValue,
      ...desiredProperties.activityAssets,
    },
    activityEmoji: {
      id: defaultValue,
      animated: defaultValue,
      name: defaultValue,
      ...desiredProperties.activityEmoji,
    },
    activityInstance: {
      applicationId: defaultValue,
      instanceId: defaultValue,
      launchId: defaultValue,
      location: defaultValue,
      users: defaultValue,
      ...desiredProperties.activityInstance,
    },
    activityLocation: {
      channelId: defaultValue,
      guildId: defaultValue,
      id: defaultValue,
      kind: defaultValue,
      ...desiredProperties.activityLocation,
    },
    application: {
      flags: defaultValue,
      flagsNew: defaultValue,
      icon: defaultValue,
      rpcOrigins: defaultValue,
      termsOfServiceUrl: defaultValue,
      privacyPolicyUrl: defaultValue,
      primarySkuId: defaultValue,
      slug: defaultValue,
      coverImage: defaultValue,
      owner: defaultValue,
      team: defaultValue,
      guildId: defaultValue,
      guild: defaultValue,
      id: defaultValue,
      name: defaultValue,
      description: defaultValue,
      botPublic: defaultValue,
      botRequireCodeGrant: defaultValue,
      verifyKey: defaultValue,
      customInstallUrl: defaultValue,
      approximateGuildCount: defaultValue,
      approximateUserInstallCount: defaultValue,
      approximateUserAuthorizationCount: defaultValue,
      installParams: defaultValue,
      bot: defaultValue,
      redirectUris: defaultValue,
      interactionsEndpointUrl: defaultValue,
      integrationTypesConfig: defaultValue,
      roleConnectionsVerificationUrl: defaultValue,
      tags: defaultValue,
      eventWebhooksUrl: defaultValue,
      eventWebhooksStatus: defaultValue,
      eventWebhooksTypes: defaultValue,
      ...desiredProperties.application,
    },
    applicationCommand: {
      options: defaultValue,
      description: defaultValue,
      guildId: defaultValue,
      nameLocalizations: defaultValue,
      descriptionLocalizations: defaultValue,
      defaultMemberPermissions: defaultValue,
      type: defaultValue,
      version: defaultValue,
      id: defaultValue,
      name: defaultValue,
      applicationId: defaultValue,
      dmPermission: defaultValue,
      ...desiredProperties.applicationCommand,
    },
    applicationCommandOption: {
      type: defaultValue,
      name: defaultValue,
      nameLocalizations: defaultValue,
      description: defaultValue,
      descriptionLocalizations: defaultValue,
      required: defaultValue,
      choices: defaultValue,
      options: defaultValue,
      channelTypes: defaultValue,
      minValue: defaultValue,
      maxValue: defaultValue,
      minLength: defaultValue,
      maxLength: defaultValue,
      autocomplete: defaultValue,
      fileTypes: defaultValue,
      ...desiredProperties.applicationCommandOption,
    },
    applicationCommandOptionChoice: {
      nameLocalizations: defaultValue,
      name: defaultValue,
      value: defaultValue,
      ...desiredProperties.applicationCommandOptionChoice,
    },
    applicationCommandPermissions: {
      id: defaultValue,
      type: defaultValue,
      permission: defaultValue,
      ...desiredProperties.applicationCommandPermissions,
    },
    attachment: {
      id: defaultValue,
      filename: defaultValue,
      title: defaultValue,
      contentType: defaultValue,
      size: defaultValue,
      url: defaultValue,
      proxyUrl: defaultValue,
      height: defaultValue,
      width: defaultValue,
      ephemeral: defaultValue,
      description: defaultValue,
      duration_secs: defaultValue,
      waveform: defaultValue,
      flags: defaultValue,
      application: defaultValue,
      clipCreatedAt: defaultValue,
      clipParticipants: defaultValue,
      placeholder: defaultValue,
      placeholderVersion: defaultValue,
      ...desiredProperties.attachment,
    },
    auditLogEntry: {
      id: defaultValue,
      userId: defaultValue,
      reason: defaultValue,
      changes: defaultValue,
      targetId: defaultValue,
      actionType: defaultValue,
      options: defaultValue,
      ...desiredProperties.auditLogEntry,
    },
    autoModerationAction: {
      type: defaultValue,
      metadata: defaultValue,
      ...desiredProperties.autoModerationAction,
    },
    autoModerationActionExecution: {
      channelId: defaultValue,
      messageId: defaultValue,
      alertSystemMessageId: defaultValue,
      guildId: defaultValue,
      userId: defaultValue,
      content: defaultValue,
      action: defaultValue,
      ruleTriggerType: defaultValue,
      ruleId: defaultValue,
      matchedKeyword: defaultValue,
      matchedContent: defaultValue,
      ...desiredProperties.autoModerationActionExecution,
    },
    autoModerationActionMetadata: {
      customMessage: defaultValue,
      durationSeconds: defaultValue,
      channelId: defaultValue,
      ...desiredProperties.autoModerationActionMetadata,
    },
    autoModerationRule: {
      triggerMetadata: defaultValue,
      id: defaultValue,
      name: defaultValue,
      guildId: defaultValue,
      eventType: defaultValue,
      triggerType: defaultValue,
      enabled: defaultValue,
      creatorId: defaultValue,
      exemptRoles: defaultValue,
      exemptChannels: defaultValue,
      actions: defaultValue,
      ...desiredProperties.autoModerationRule,
    },
    autoModerationRuleTriggerMetadata: {
      keywordFilter: defaultValue,
      regexPatterns: defaultValue,
      presets: defaultValue,
      allowList: defaultValue,
      mentionTotalLimit: defaultValue,
      mentionRaidProtectionEnabled: defaultValue,
      ...desiredProperties.autoModerationRuleTriggerMetadata,
    },
    channel: {
      type: defaultValue,
      position: defaultValue,
      name: defaultValue,
      topic: defaultValue,
      bitrate: defaultValue,
      userLimit: defaultValue,
      rateLimitPerUser: defaultValue,
      rtcRegion: defaultValue,
      videoQualityMode: defaultValue,
      guildId: defaultValue,
      lastPinTimestamp: defaultValue,
      permissionOverwrites: defaultValue,
      id: defaultValue,
      permissions: defaultValue,
      appPermissions: defaultValue,
      lastMessageId: defaultValue,
      ownerId: defaultValue,
      applicationId: defaultValue,
      parentId: defaultValue,
      memberCount: defaultValue,
      messageCount: defaultValue,
      defaultAutoArchiveDuration: defaultValue,
      flags: defaultValue,
      appliedTags: defaultValue,
      availableTags: defaultValue,
      defaultForumLayout: defaultValue,
      defaultReactionEmoji: defaultValue,
      defaultSortOrder: defaultValue,
      defaultThreadRateLimitPerUser: defaultValue,
      icon: defaultValue,
      member: defaultValue,
      recipients: defaultValue,
      totalMessageSent: defaultValue,
      threadMetadata: defaultValue,
      ...desiredProperties.channel,
    },
    channelInfo: {
      guildId: defaultValue,
      channels: defaultValue,
      ...desiredProperties.channelInfo,
    },
    channelInfoData: {
      id: defaultValue,
      voiceStartTime: defaultValue,
      status: defaultValue,
      ...desiredProperties.channelInfoData,
    },
    channelMention: {
      id: defaultValue,
      guildId: defaultValue,
      type: defaultValue,
      name: defaultValue,
      ...desiredProperties.channelMention,
    },
    collectibles: {
      nameplate: defaultValue,
      ...desiredProperties.collectibles,
    },
    component: {
      type: defaultValue,
      customId: defaultValue,
      required: defaultValue,
      disabled: defaultValue,
      style: defaultValue,
      label: defaultValue,
      value: defaultValue,
      default: defaultValue,
      emoji: defaultValue,
      url: defaultValue,
      channelTypes: defaultValue,
      options: defaultValue,
      placeholder: defaultValue,
      minValues: defaultValue,
      maxValues: defaultValue,
      minLength: defaultValue,
      maxLength: defaultValue,
      components: defaultValue,
      defaultValues: defaultValue,
      skuId: defaultValue,
      id: defaultValue,
      accessory: defaultValue,
      content: defaultValue,
      description: defaultValue,
      spoiler: defaultValue,
      items: defaultValue,
      divider: defaultValue,
      spacing: defaultValue,
      file: defaultValue,
      media: defaultValue,
      accentColor: defaultValue,
      name: defaultValue,
      size: defaultValue,
      component: defaultValue,
      values: defaultValue,
      resolved: defaultValue,
      fileTypes: defaultValue,
      groups: defaultValue,
      ...desiredProperties.component,
    },
    embed: {
      description: defaultValue,
      type: defaultValue,
      url: defaultValue,
      image: defaultValue,
      video: defaultValue,
      audio: defaultValue,
      title: defaultValue,
      timestamp: defaultValue,
      color: defaultValue,
      footer: defaultValue,
      thumbnail: defaultValue,
      provider: defaultValue,
      author: defaultValue,
      fields: defaultValue,
      components: defaultValue,
      flags: defaultValue,
      ...desiredProperties.embed,
    },
    embedAudio: {
      url: defaultValue,
      proxyUrl: defaultValue,
      contentType: defaultValue,
      description: defaultValue,
      ...desiredProperties.embedAudio,
    },
    embedAuthor: {
      url: defaultValue,
      iconUrl: defaultValue,
      proxyIconUrl: defaultValue,
      name: defaultValue,
      ...desiredProperties.embedAuthor,
    },
    embedFooter: {
      iconUrl: defaultValue,
      proxyIconUrl: defaultValue,
      text: defaultValue,
      ...desiredProperties.embedFooter,
    },
    embedImage: {
      proxyUrl: defaultValue,
      height: defaultValue,
      width: defaultValue,
      url: defaultValue,
      contentType: defaultValue,
      placeholder: defaultValue,
      placeholderVersion: defaultValue,
      description: defaultValue,
      flags: defaultValue,
      ...desiredProperties.embedImage,
    },
    embedVideo: {
      proxyUrl: defaultValue,
      height: defaultValue,
      width: defaultValue,
      url: defaultValue,
      contentType: defaultValue,
      placeholder: defaultValue,
      placeholderVersion: defaultValue,
      description: defaultValue,
      flags: defaultValue,
      ...desiredProperties.embedVideo,
    },
    forumTag: {
      emojiId: defaultValue,
      emojiName: defaultValue,
      id: defaultValue,
      moderated: defaultValue,
      name: defaultValue,
      ...desiredProperties.forumTag,
    },
    gatewayBot: {
      url: defaultValue,
      shards: defaultValue,
      sessionStartLimit: defaultValue,
      ...desiredProperties.gatewayBot,
    },
    emoji: {
      id: defaultValue,
      name: defaultValue,
      roles: defaultValue,
      user: defaultValue,
      ...desiredProperties.emoji,
    },
    defaultReactionEmoji: {
      emojiId: defaultValue,
      emojiName: defaultValue,
      ...desiredProperties.defaultReactionEmoji,
    },
    guild: {
      afkTimeout: defaultValue,
      approximateMemberCount: defaultValue,
      approximatePresenceCount: defaultValue,
      defaultMessageNotifications: defaultValue,
      description: defaultValue,
      explicitContentFilter: defaultValue,
      maxMembers: defaultValue,
      maxPresences: defaultValue,
      maxVideoChannelUsers: defaultValue,
      mfaLevel: defaultValue,
      name: defaultValue,
      channels: defaultValue,
      emojis: defaultValue,
      iconHash: defaultValue,
      large: defaultValue,
      members: defaultValue,
      owner: defaultValue,
      presences: defaultValue,
      roles: defaultValue,
      stickers: defaultValue,
      toggles: defaultValue,
      unavailable: defaultValue,
      voiceStates: defaultValue,
      widgetEnabled: defaultValue,
      nsfwLevel: defaultValue,
      preferredLocale: defaultValue,
      premiumSubscriptionCount: defaultValue,
      premiumTier: defaultValue,
      stageInstances: defaultValue,
      systemChannelFlags: defaultValue,
      vanityUrlCode: defaultValue,
      verificationLevel: defaultValue,
      welcomeScreen: defaultValue,
      discoverySplash: defaultValue,
      joinedAt: defaultValue,
      memberCount: defaultValue,
      shardId: defaultValue,
      icon: defaultValue,
      banner: defaultValue,
      splash: defaultValue,
      id: defaultValue,
      ownerId: defaultValue,
      permissions: defaultValue,
      afkChannelId: defaultValue,
      widgetChannelId: defaultValue,
      applicationId: defaultValue,
      systemChannelId: defaultValue,
      rulesChannelId: defaultValue,
      publicUpdatesChannelId: defaultValue,
      premiumProgressBarEnabled: defaultValue,
      safetyAlertsChannelId: defaultValue,
      maxStageVideoChannelUsers: defaultValue,
      incidentsData: defaultValue,
      ...desiredProperties.guild,
    },
    guildApplicationCommandPermissions: {
      id: defaultValue,
      guildId: defaultValue,
      applicationId: defaultValue,
      permissions: defaultValue,
      ...desiredProperties.guildApplicationCommandPermissions,
    },
    guildWidget: {
      id: defaultValue,
      name: defaultValue,
      members: defaultValue,
      channels: defaultValue,
      instantInvite: defaultValue,
      presenceCount: defaultValue,
      ...desiredProperties.guildWidget,
    },
    guildWidgetSettings: {
      channelId: defaultValue,
      enabled: defaultValue,
      ...desiredProperties.guildWidgetSettings,
    },
    incidentsData: {
      dmSpamDetectedAt: defaultValue,
      dmsDisabledUntil: defaultValue,
      invitesDisabledUntil: defaultValue,
      raidDetectedAt: defaultValue,
      ...desiredProperties.incidentsData,
    },
    integration: {
      user: defaultValue,
      enabled: defaultValue,
      syncing: defaultValue,
      roleId: defaultValue,
      enableEmoticons: defaultValue,
      expireBehavior: defaultValue,
      expireGracePeriod: defaultValue,
      syncedAt: defaultValue,
      subscriberCount: defaultValue,
      revoked: defaultValue,
      application: defaultValue,
      id: defaultValue,
      name: defaultValue,
      guildId: defaultValue,
      type: defaultValue,
      account: defaultValue,
      scopes: defaultValue,
      ...desiredProperties.integration,
    },
    integrationAccount: {
      id: defaultValue,
      name: defaultValue,
      ...desiredProperties.integrationAccount,
    },
    integrationApplication: {
      bot: defaultValue,
      icon: defaultValue,
      id: defaultValue,
      name: defaultValue,
      description: defaultValue,
      ...desiredProperties.integrationApplication,
    },
    interaction: {
      id: defaultValue,
      applicationId: defaultValue,
      type: defaultValue,
      guild: defaultValue,
      guildId: defaultValue,
      channel: defaultValue,
      channelId: defaultValue,
      member: defaultValue,
      user: defaultValue,
      token: defaultValue,
      version: defaultValue,
      message: defaultValue,
      data: defaultValue,
      locale: defaultValue,
      guildLocale: defaultValue,
      entitlements: defaultValue,
      appPermissions: defaultValue,
      authorizingIntegrationOwners: defaultValue,
      context: defaultValue,
      attachmentSizeLimit: defaultValue,
      ...desiredProperties.interaction,
    },
    interactionCallback: {
      type: defaultValue,
      id: defaultValue,
      activityInstanceId: defaultValue,
      responseMessageEphemeral: defaultValue,
      responseMessageId: defaultValue,
      responseMessageLoading: defaultValue,
      ...desiredProperties.interactionCallback,
    },
    interactionCallbackResponse: {
      interaction: defaultValue,
      resource: defaultValue,
      ...desiredProperties.interactionCallbackResponse,
    },
    interactionDataOption: {
      focused: defaultValue,
      name: defaultValue,
      type: defaultValue,
      value: defaultValue,
      options: defaultValue,
      ...desiredProperties.interactionDataOption,
    },
    interactionData: {
      components: defaultValue,
      customId: defaultValue,
      id: defaultValue,
      name: defaultValue,
      options: defaultValue,
      resolved: defaultValue,
      targetId: defaultValue,
      type: defaultValue,
      values: defaultValue,
      componentType: defaultValue,
      ...desiredProperties.interactionData,
    },
    interactionDataResolved: {
      users: defaultValue,
      members: defaultValue,
      roles: defaultValue,
      channels: defaultValue,
      messages: defaultValue,
      attachments: defaultValue,
      ...desiredProperties.interactionDataResolved,
    },
    interactionResource: {
      type: defaultValue,
      activityInstance: defaultValue,
      message: defaultValue,
      ...desiredProperties.interactionResource,
    },
    invite: {
      type: defaultValue,
      channelId: defaultValue,
      code: defaultValue,
      createdAt: defaultValue,
      guildId: defaultValue,
      inviter: defaultValue,
      maxAge: defaultValue,
      maxUses: defaultValue,
      targetType: defaultValue,
      targetUser: defaultValue,
      targetApplication: defaultValue,
      temporary: defaultValue,
      uses: defaultValue,
      approximateMemberCount: defaultValue,
      approximatePresenceCount: defaultValue,
      guildScheduledEvent: defaultValue,
      expiresAt: defaultValue,
      flags: defaultValue,
      roles: defaultValue,
      ...desiredProperties.invite,
    },
    member: {
      id: defaultValue,
      guildId: defaultValue,
      user: defaultValue,
      nick: defaultValue,
      roles: defaultValue,
      joinedAt: defaultValue,
      premiumSince: defaultValue,
      avatar: defaultValue,
      banner: defaultValue,
      permissions: defaultValue,
      communicationDisabledUntil: defaultValue,
      toggles: defaultValue,
      avatarDecorationData: defaultValue,
      collectibles: defaultValue,
      ...desiredProperties.member,
    },
    message: {
      activity: defaultValue,
      application: defaultValue,
      applicationId: defaultValue,
      attachments: defaultValue,
      author: defaultValue,
      channelId: defaultValue,
      components: defaultValue,
      content: defaultValue,
      editedTimestamp: defaultValue,
      embeds: defaultValue,
      guildId: defaultValue,
      id: defaultValue,
      interactionMetadata: defaultValue,
      interaction: defaultValue,
      member: defaultValue,
      mentionChannels: defaultValue,
      mentionedRoleIds: defaultValue,
      mentions: defaultValue,
      channelType: defaultValue,
      messageReference: defaultValue,
      messageSnapshots: defaultValue,
      referencedMessage: defaultValue,
      nonce: defaultValue,
      reactions: defaultValue,
      stickerItems: defaultValue,
      thread: defaultValue,
      type: defaultValue,
      webhookId: defaultValue,
      poll: defaultValue,
      call: defaultValue,
      sharedClientTheme: defaultValue,
      actor: defaultValue,
      resolved: defaultValue,
      ...desiredProperties.message,
    },
    messageActivity: {
      type: defaultValue,
      partyId: defaultValue,
      ...desiredProperties.messageActivity,
    },
    messageSnapshot: {
      message: defaultValue,
      ...desiredProperties.messageSnapshot,
    },
    messageInteractionMetadata: {
      id: defaultValue,
      type: defaultValue,
      user: defaultValue,
      authorizingIntegrationOwners: defaultValue,
      originalResponseMessageId: defaultValue,
      interactedMessageId: defaultValue,
      triggeringInteractionMetadata: defaultValue,
      targetMessageId: defaultValue,
      targetUser: defaultValue,
      ...desiredProperties.messageInteractionMetadata,
    },
    messagePin: {
      message: defaultValue,
      pinnedAt: defaultValue,
      ...desiredProperties.messagePin,
    },
    messageInteraction: {
      id: defaultValue,
      member: defaultValue,
      name: defaultValue,
      type: defaultValue,
      user: defaultValue,
      ...desiredProperties.messageInteraction,
    },
    messageReference: {
      messageId: defaultValue,
      channelId: defaultValue,
      guildId: defaultValue,
      failIfNotExists: defaultValue,
      type: defaultValue,
      ...desiredProperties.messageReference,
    },
    messageCall: {
      participants: defaultValue,
      endedTimestamp: defaultValue,
      ...desiredProperties.messageCall,
    },
    nameplate: {
      skuId: defaultValue,
      asset: defaultValue,
      label: defaultValue,
      palette: defaultValue,
      ...desiredProperties.nameplate,
    },
    optionalAuditEntryInfo: {
      applicationId: defaultValue,
      autoModerationRuleName: defaultValue,
      autoModerationRuleTriggerType: defaultValue,
      channelId: defaultValue,
      count: defaultValue,
      deleteMemberDays: defaultValue,
      id: defaultValue,
      membersRemoved: defaultValue,
      messageId: defaultValue,
      roleName: defaultValue,
      type: defaultValue,
      integrationType: defaultValue,
      status: defaultValue,
      ...desiredProperties.optionalAuditEntryInfo,
    },
    presence: {
      desktop: defaultValue,
      mobile: defaultValue,
      web: defaultValue,
      vr: defaultValue,
      user: defaultValue,
      guildId: defaultValue,
      status: defaultValue,
      activities: defaultValue,
      ...desiredProperties.presence,
    },
    role: {
      name: defaultValue,
      guildId: defaultValue,
      position: defaultValue,
      color: defaultValue,
      colors: defaultValue,
      id: defaultValue,
      permissions: defaultValue,
      icon: defaultValue,
      unicodeEmoji: defaultValue,
      flags: defaultValue,
      tags: defaultValue,
      toggles: defaultValue,
      ...desiredProperties.role,
    },
    roleColors: {
      primaryColor: defaultValue,
      secondaryColor: defaultValue,
      tertiaryColor: defaultValue,
      ...desiredProperties.roleColors,
    },
    scheduledEvent: {
      id: defaultValue,
      guildId: defaultValue,
      channelId: defaultValue,
      creatorId: defaultValue,
      scheduledStartTime: defaultValue,
      scheduledEndTime: defaultValue,
      entityId: defaultValue,
      creator: defaultValue,
      name: defaultValue,
      description: defaultValue,
      privacyLevel: defaultValue,
      status: defaultValue,
      entityType: defaultValue,
      userCount: defaultValue,
      location: defaultValue,
      image: defaultValue,
      recurrenceRule: defaultValue,
      ...desiredProperties.scheduledEvent,
    },
    scheduledEventRecurrenceRule: {
      start: defaultValue,
      end: defaultValue,
      frequency: defaultValue,
      interval: defaultValue,
      byWeekday: defaultValue,
      byNWeekday: defaultValue,
      byMonth: defaultValue,
      byMonthDay: defaultValue,
      byYearDay: defaultValue,
      count: defaultValue,
      ...desiredProperties.scheduledEventRecurrenceRule,
    },
    sessionStartLimit: {
      total: defaultValue,
      remaining: defaultValue,
      resetAfter: defaultValue,
      maxConcurrency: defaultValue,
      ...desiredProperties.sessionStartLimit,
    },
    sharedClientTheme: {
      colors: defaultValue,
      baseMix: defaultValue,
      gradientAngle: defaultValue,
      baseTheme: defaultValue,
      ...desiredProperties.sharedClientTheme,
    },
    stageInstance: {
      id: defaultValue,
      guildId: defaultValue,
      channelId: defaultValue,
      topic: defaultValue,
      guildScheduledEventId: defaultValue,
      ...desiredProperties.stageInstance,
    },
    inviteStageInstance: {
      members: defaultValue,
      participantCount: defaultValue,
      speakerCount: defaultValue,
      topic: defaultValue,
      ...desiredProperties.inviteStageInstance,
    },
    mediaGalleryItem: {
      media: defaultValue,
      description: defaultValue,
      spoiler: defaultValue,
      ...desiredProperties.mediaGalleryItem,
    },
    collapsibleItem: {
      label: defaultValue,
      description: defaultValue,
      expanded: defaultValue,
      components: defaultValue,
      ...desiredProperties.collapsibleItem,
    },
    overflowMenuGroup: {
      label: defaultValue,
      components: defaultValue,
      ...desiredProperties.overflowMenuGroup,
    },
    sticker: {
      id: defaultValue,
      packId: defaultValue,
      name: defaultValue,
      description: defaultValue,
      tags: defaultValue,
      type: defaultValue,
      formatType: defaultValue,
      available: defaultValue,
      guildId: defaultValue,
      user: defaultValue,
      sortValue: defaultValue,
      ...desiredProperties.sticker,
    },
    stickerPack: {
      coverStickerId: defaultValue,
      bannerAssetId: defaultValue,
      id: defaultValue,
      name: defaultValue,
      description: defaultValue,
      stickers: defaultValue,
      skuId: defaultValue,
      ...desiredProperties.stickerPack,
    },
    team: {
      icon: defaultValue,
      id: defaultValue,
      name: defaultValue,
      ownerUserId: defaultValue,
      members: defaultValue,
      ...desiredProperties.team,
    },
    teamMember: {
      membershipState: defaultValue,
      teamId: defaultValue,
      user: defaultValue,
      role: defaultValue,
      ...desiredProperties.teamMember,
    },
    template: {
      description: defaultValue,
      isDirty: defaultValue,
      name: defaultValue,
      creatorId: defaultValue,
      createdAt: defaultValue,
      code: defaultValue,
      usageCount: defaultValue,
      creator: defaultValue,
      updatedAt: defaultValue,
      sourceGuildId: defaultValue,
      serializedSourceGuild: defaultValue,
      ...desiredProperties.template,
    },
    threadMember: {
      flags: defaultValue,
      id: defaultValue,
      userId: defaultValue,
      joinTimestamp: defaultValue,
      member: defaultValue,
      ...desiredProperties.threadMember,
    },
    threadMemberGuildCreate: {
      joinTimestamp: defaultValue,
      ...desiredProperties.threadMemberGuildCreate,
    },
    unfurledMediaItem: {
      url: defaultValue,
      proxyUrl: defaultValue,
      height: defaultValue,
      width: defaultValue,
      contentType: defaultValue,
      attachmentId: defaultValue,
      flags: defaultValue,
      placeholder: defaultValue,
      placeholderVersion: defaultValue,
      contentScanMetadata: defaultValue,
      ...desiredProperties.unfurledMediaItem,
    },
    user: {
      username: defaultValue,
      globalName: defaultValue,
      locale: defaultValue,
      flags: defaultValue,
      premiumType: defaultValue,
      publicFlags: defaultValue,
      accentColor: defaultValue,
      id: defaultValue,
      discriminator: defaultValue,
      avatar: defaultValue,
      email: defaultValue,
      banner: defaultValue,
      avatarDecorationData: defaultValue,
      toggles: defaultValue,
      collectibles: defaultValue,
      primaryGuild: defaultValue,
      ...desiredProperties.user,
    },
    userPrimaryGuild: {
      identityGuildId: defaultValue,
      identityEnabled: defaultValue,
      tag: defaultValue,
      badge: defaultValue,
      ...desiredProperties.userPrimaryGuild,
    },
    avatarDecorationData: {
      asset: defaultValue,
      skuId: defaultValue,
      ...desiredProperties.avatarDecorationData,
    },
    voiceRegion: {
      id: defaultValue,
      name: defaultValue,
      custom: defaultValue,
      optimal: defaultValue,
      deprecated: defaultValue,
      ...desiredProperties.voiceRegion,
    },
    webhook: {
      id: defaultValue,
      type: defaultValue,
      guildId: defaultValue,
      channelId: defaultValue,
      user: defaultValue,
      name: defaultValue,
      avatar: defaultValue,
      token: defaultValue,
      applicationId: defaultValue,
      sourceGuild: defaultValue,
      sourceChannel: defaultValue,
      url: defaultValue,
      ...desiredProperties.webhook,
    },
    guildOnboarding: {
      defaultChannelIds: defaultValue,
      enabled: defaultValue,
      guildId: defaultValue,
      mode: defaultValue,
      prompts: defaultValue,
      ...desiredProperties.guildOnboarding,
    },
    guildOnboardingPrompt: {
      id: defaultValue,
      inOnboarding: defaultValue,
      options: defaultValue,
      required: defaultValue,
      singleSelect: defaultValue,
      title: defaultValue,
      type: defaultValue,
      ...desiredProperties.guildOnboardingPrompt,
    },
    guildOnboardingPromptOption: {
      channelIds: defaultValue,
      description: defaultValue,
      emoji: defaultValue,
      id: defaultValue,
      roleIds: defaultValue,
      title: defaultValue,
      ...desiredProperties.guildOnboardingPromptOption,
    },
    entitlement: {
      id: defaultValue,
      skuId: defaultValue,
      userId: defaultValue,
      guildId: defaultValue,
      applicationId: defaultValue,
      type: defaultValue,
      deleted: defaultValue,
      startsAt: defaultValue,
      endsAt: defaultValue,
      consumed: defaultValue,
      ...desiredProperties.entitlement,
    },
    sku: {
      id: defaultValue,
      type: defaultValue,
      applicationId: defaultValue,
      name: defaultValue,
      slug: defaultValue,
      flags: defaultValue,
      ...desiredProperties.sku,
    },
    voiceState: {
      requestToSpeakTimestamp: defaultValue,
      channelId: defaultValue,
      guildId: defaultValue,
      toggles: defaultValue,
      sessionId: defaultValue,
      userId: defaultValue,
      ...desiredProperties.voiceState,
    },
    poll: {
      question: defaultValue,
      answers: defaultValue,
      expiry: defaultValue,
      layoutType: defaultValue,
      allowMultiselect: defaultValue,
      results: defaultValue,
      ...desiredProperties.poll,
    },
    pollAnswer: {
      answerId: defaultValue,
      pollMedia: defaultValue,
      ...desiredProperties.pollAnswer,
    },
    pollResult: {
      isFinalized: defaultValue,
      answerCounts: defaultValue,
      ...desiredProperties.pollResult,
    },
    pollAnswerCount: {
      id: defaultValue,
      count: defaultValue,
      meVoted: defaultValue,
      ...desiredProperties.pollAnswerCount,
    },
    pollMedia: {
      text: defaultValue,
      emoji: defaultValue,
      ...desiredProperties.pollMedia,
    },
    subscription: {
      canceledAt: defaultValue,
      country: defaultValue,
      currentPeriodEnd: defaultValue,
      currentPeriodStart: defaultValue,
      renewalSkuIds: defaultValue,
      entitlementIds: defaultValue,
      id: defaultValue,
      skuIds: defaultValue,
      status: defaultValue,
      userId: defaultValue,
      ...desiredProperties.subscription,
    },
    soundboardSound: {
      available: defaultValue,
      emojiId: defaultValue,
      emojiName: defaultValue,
      guildId: defaultValue,
      name: defaultValue,
      soundId: defaultValue,
      user: defaultValue,
      volume: defaultValue,
      ...desiredProperties.soundboardSound,
    },
    lobby: {
      id: defaultValue,
      applicationId: defaultValue,
      metadata: defaultValue,
      members: defaultValue,
      linkedChannel: defaultValue,
      ...desiredProperties.lobby,
    },
    lobbyMember: {
      id: defaultValue,
      metadata: defaultValue,
      flags: defaultValue,
      additionalName: defaultValue,
      ...desiredProperties.lobbyMember,
    },
    lobbyMessage: {
      id: defaultValue,
      content: defaultValue,
      applicationId: defaultValue,
      flags: defaultValue,
      author: defaultValue,
      lobbyMember: defaultValue,
      channelId: defaultValue,
      lobbyId: defaultValue,
      metadata: defaultValue,
      moderationMetadata: defaultValue,
      type: defaultValue,
      ...desiredProperties.lobbyMessage,
    },
    lobbyMessageLobbyMember: {
      additionalName: defaultValue,
      ...desiredProperties.lobbyMessageLobbyMember,
    },
    lobbyInvite: {
      code: defaultValue,
      ...desiredProperties.lobbyInvite,
    },
    welcomeScreen: {
      description: defaultValue,
      welcomeChannels: defaultValue,
      ...desiredProperties.welcomeScreen,
    },
    welcomeScreenChannel: {
      channelId: defaultValue,
      description: defaultValue,
      emojiId: defaultValue,
      emojiName: defaultValue,
      ...desiredProperties.welcomeScreenChannel,
    },
  } satisfies BaseTransformersDesiredProperties as CompleteDesiredProperties<T, TBehavior, TDefault>;
}

/**
 * Get the name of the transformer of an object, or never if it is not a transformed object.
 *
 * @remarks
 * `Required` is needed because `TransformerSymbol` is optional, and an optional property does not match a required one.
 *
 * @private This is subject to breaking changes without notice.
 */
export type TransformerKey<T> = Required<T> extends { [TransformerSymbol]: infer K extends keyof TransformersObjects } ? K : never;

/** @private This is subject to breaking changes without notices */
export type Complete<TObj, TDefault> = {
  [K in keyof TObj]-?: undefined extends TObj[K] ? TDefault : Exclude<TObj[K], undefined>;
};

/** @private This is subject to breaking changes without notices */
export type CompleteByKeys<TObj, Keys extends string, TDefault> = {
  [K in Keys]-?: K extends keyof TObj ? (undefined extends TObj[K] ? TDefault : Exclude<TObj[K], undefined>) : TDefault;
};

/** @private This is subject to breaking changes without notices */
export type JoinTuple<T extends string[], TDelimiter extends string> = T extends readonly [infer F extends string, ...infer R extends string[]]
  ? R['length'] extends 0
    ? F
    : `${F}${TDelimiter}${JoinTuple<R, TDelimiter>}`
  : '';

/** @private This is subject to breaking changes without notices */
export type DesiredPropertiesMetadata = {
  [K in keyof TransformersObjects]?: {
    dependencies: {
      [Key in keyof TransformersObjects[K]]?: (keyof TransformersObjects[K])[];
    };
    alwaysPresents: (keyof TransformersObjects[K])[];
  };
};

/** @private This is subject to breaking changes without notice. */
export type DesirableProperties<T extends TransformersObjects[keyof TransformersObjects]> = Exclude<
  keyof T,
  // Exclude the name of the transformer
  | typeof TransformerSymbol
  // Exclude the props that depend on something else from the desirable properties
  | keyof TransformersDesiredPropertiesMetadata[TransformerKey<T>]['dependencies']
  // Exclude the props that are always present
  | TransformersDesiredPropertiesMetadata[TransformerKey<T>]['alwaysPresents'][number]
>;

/** @private This is subject to breaking changes without notices */
export type DesiredPropertiesMapper<T extends TransformersObjects[keyof TransformersObjects]> = {
  [Key in DesirableProperties<T>]: boolean;
};

declare const TypeErrorSymbol: unique symbol;

/** @private This is subject to breaking changes without notices */
export interface DesiredPropertiesError<T extends string> {
  [TypeErrorSymbol]: T;
}

/** @private This is subject to breaking changes without notices */
export type AreDependenciesSatisfied<T, TDependencies extends Record<string, string[]> | undefined, TProps> = {
  [K in keyof T]: IsKeyDesired<T[K], TDependencies, TProps> extends true ? true : false;
};

/** @private This is subject to breaking changes without notice. */
export type IsKeyDesired<TKey, TDependencies extends Record<string, string[]> | undefined, TProps> = [TProps] extends [never] // If the props are never, all props are allowed
  ? true
  : TKey extends keyof TProps // The key has a desired props?
    ? // Yes, is it true?
      TProps[TKey] extends true
      ? // Yes, this is a key to include
        true
      : // No, this is a key to exclude
        DesiredPropertiesError<`This property is not set as desired in desiredProperties option in createBot(), so you can't use it. More info here: https://discordeno.js.org/desired-props`>
    : // No, it is a props with dependencies?
      TKey extends keyof TDependencies
      ? // Yes, has all of its dependencies satisfied?
        AreDependenciesSatisfied<TDependencies[TKey], TDependencies, TProps> extends true[]
        ? // Yes, this is a key to include
          true
        : // No, this is a key to not include
          DesiredPropertiesError<`This property depends on the following properties: ${JoinTuple<NonNullable<TDependencies>[TKey], ', '>}. Not all of these props are set as desired in desiredProperties option in createBot(), so you can't use it. More info here: https://discordeno.js.org/desired-props`>
      : // No, we include it but it does not have neither props nor dependencies
        true;

/** The behavior it should be used when resolving an undesired property */
export enum DesiredPropertiesBehavior {
  /** When this behavior is used the key will be missing completely */
  RemoveKey,
  /** When this behavior is used the key will be a string explaining why the property is disabled */
  ChangeType,
}

/** @private This is subject to breaking changes without notice. */
export type RemoveKeyIfUndesired<Key, T, TProps extends TransformersDesiredProperties> =
  IsKeyDesired<Key, TransformersDesiredPropertiesMetadata[TransformerKey<T>]['dependencies'], TProps[TransformerKey<T>]> extends true ? Key : never;

/** @private This is subject to breaking changes without notice. */
export type GetErrorWhenUndesired<
  Key extends keyof T,
  T,
  TProps extends TransformersDesiredProperties,
  // This generic value is used as an alias
  TIsDesired = IsKeyDesired<Key, TransformersDesiredPropertiesMetadata[TransformerKey<T>]['dependencies'], TProps[TransformerKey<T>]>,
> = TIsDesired extends true ? TransformProperty<T[Key], TProps> : TIsDesired;

/** @private This is subject to breaking changes without notices */
export type IsObject<T> = T extends object ? (T extends Function ? false : true) : false;

// If the object is a transformed object, a collection of transformed object or an array of transformed objects we need to apply the desired props to them as well
// NOTE: changing the order of these ternaries can cause bugs, for this reason we check in this order:
//      - Is it an array?
//      - Is it a collection?
//      - Is it a bot?
//      - Is it an async function?
//      - Is it a transformed object?
//      - Is it an object?
//      - It's not an object

/**
 * Transform a generic object properties based on the desired properties and behavior for other transformer objects in the object.
 */
export type TransformProperty<T, TProps extends TransformersDesiredProperties> =
  T extends Array<infer U> // is it an array?
    ? // Yes, apply the desired props
      TransformProperty<U, TProps>[]
    : // No, is it a collection?
      T extends Collection<infer U, infer UObj>
      ? // Yes, check for nested proprieties
        Collection<U, TransformProperty<UObj, TProps>>
      : // No, is it a Bot?
        T extends Bot
        ? // Yes, return a bot with the correct set of props & behavior
          Bot extends T
          ? Bot<TProps>
          : // It has more properties than the bot, keep them
            Bot<TProps> & Omit<T, keyof Bot>
        : // No, is it an async function?
          T extends (...args: infer P) => Promise<infer R>
          ? // Yes, we need to ensure we transform the return type as well
            (...args: P) => Promise<TransformProperty<R, TProps>>
          : // No, is it a transformed object?
            Required<T> extends { [TransformerSymbol]: keyof TransformersObjects }
            ? // Yes, apply the desired props
              SetupDesiredProps<T, TProps>
            : // No, is it an object?
              IsObject<T> extends true
              ? // Yes, we need to ensure we transform the nested properties as well
                { [K in keyof T]: TransformProperty<T[K], TProps> }
              : // No, this is a normal value such as string / bigint / number
                T;

/**
 * Apply desired properties to an object.
 *
 * @remarks
 * If the object is not a transformed object that supports desired properties this function behaves the same as TransformProperty on the entire object.
 */
export type SetupDesiredProps<T, TProps extends TransformersDesiredProperties> = {
  // The name of the transformer is always removed, as the objects do not have it
  // Only treat ChangeType as ChangeType; RemoveKey and wider unions (including the base TransformersDesiredProperties) default to RemoveKey
  [Key in keyof T as Key extends typeof TransformerSymbol
    ? never
    : TProps['~behavior'] extends DesiredPropertiesBehavior.ChangeType
      ? Key
      : RemoveKeyIfUndesired<Key, T, TProps>]: TProps['~behavior'] extends DesiredPropertiesBehavior.ChangeType
    ? GetErrorWhenUndesired<Key, T, TProps>
    : TransformProperty<T[Key], TProps>;
};

/** @private This is subject to breaking changes without notice. */
export type BaseTransformersDesiredProperties = {
  [Key in keyof TransformersObjects]: DesiredPropertiesMapper<TransformersObjects[Key]>;
};

/**
 * The desired properties for each transformer object.
 */
export type TransformersDesiredProperties = BaseTransformersDesiredProperties & {
  /**
   * The behavior to use when resolving an undesired property.
   *
   * @remarks
   * This is a type-only property, it does not exist at runtime.
   *
   * It begins with `~` to sort it last in autocomplete.
   *
   * @private This is subject to breaking changes without notice.
   *
   * @default DesiredPropertiesBehavior.RemoveKey
   */
  '~behavior': DesiredPropertiesBehavior;
};

/** @private This is subject to breaking changes without notices */
export type CompleteDesiredProperties<
  T extends RecursivePartial<BaseTransformersDesiredProperties>,
  TBehavior extends DesiredPropertiesBehavior | undefined = undefined,
  TTDefault extends boolean = false,
> = {
  [K in keyof BaseTransformersDesiredProperties]: Complete<Partial<BaseTransformersDesiredProperties[K]> & T[K], TTDefault>;
} & {
  '~behavior': [TBehavior] extends [DesiredPropertiesBehavior]
    ? TBehavior
    : T extends { '~behavior': infer B extends DesiredPropertiesBehavior }
      ? B
      : DesiredPropertiesBehavior.RemoveKey;
};
