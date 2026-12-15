// The drawing vocabulary for scene recipes. The schema, the art and the /scenes gallery all read these lists.
export const SCREENS = [
  'off', 'search', 'stackoverflow', 'docs', 'ide', 'autocomplete', 'chat', 'chat-image', 'voice',
  'terminal', 'agent-terminal', 'agents-grid', 'browser-agent', 'report', 'spreadsheet', 'image-gen',
  'video', 'music', 'stock-chart', 'science', 'inbox', 'code-review',
] as const;

export const PROPS = [
  'coffee', 'books', 'sticky-notes', 'pizza', 'phone', 'second-monitor', 'headphones', 'plant',
  'newspaper', 'medal', 'money',
] as const;

export const MOODS = ['tired', 'focused', 'relaxed', 'amazed', 'worried'] as const;

export const CATEGORIES = [
  'assistant', 'model', 'coding', 'agent', 'media', 'open-weights', 'research', 'industry',
] as const;

export type Screen = (typeof SCREENS)[number];
export type Prop = (typeof PROPS)[number];
export type Mood = (typeof MOODS)[number];

export interface SceneRecipe {
  screen: Screen;
  lines?: string[];
  clock: string;
  mood: Mood;
  props?: Prop[];
  robots?: number;
  headline?: string;
  device?: 'monitor' | 'phone';
}
