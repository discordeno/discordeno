import { ComponentsBuilder } from './builders/components.js';
import { EmbedsBuilder } from './builders/embeds.js';

export * from './builders/actionRow.js';
export type { BaseComponentsBuilder } from './builders/baseComponents.js';
export * from './builders/components.js';
export type { ContainerBuilder } from './builders/container.js';
export * from './builders/embeds.js';
export * from './builders/section.js';

export const createComponents = (): ComponentsBuilder => new ComponentsBuilder();
export const createEmbeds = (): EmbedsBuilder => new EmbedsBuilder();
