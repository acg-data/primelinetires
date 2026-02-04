const BOT_USER_AGENTS = [
  'googlebot',
  'google-inspectiontool',
  'googleother',
  'bingbot',
  'slurp',
  'duckduckbot',
  'baiduspider',
  'yandexbot',
  'sogou',
  'exabot',
  'facebot',
  'facebookexternalhit',
  'ia_archiver',
  'twitterbot',
  'linkedinbot',
  'embedly',
  'quora link preview',
  'showyoubot',
  'outbrain',
  'pinterest',
  'pinterestbot',
  'slackbot',
  'vkshare',
  'w3c_validator',
  'whatsapp',
  'redditbot',
  'applebot',
  'flipboard',
  'tumblr',
  'bitlybot',
  'skypeuripreview',
  'nuzzel',
  'discordbot',
  'qwantify',
  'google page speed',
  'chrome-lighthouse',
  'screaming frog',
  'ahrefs',
  'semrush',
  'mj12bot',
  'dotbot',
  'petalbot',
  'bytespider',
];

export function isBot(userAgent: string | undefined): boolean {
  if (!userAgent) return false;
  
  const lowerUA = userAgent.toLowerCase();
  return BOT_USER_AGENTS.some(bot => lowerUA.includes(bot));
}

export function getBotName(userAgent: string | undefined): string | null {
  if (!userAgent) return null;
  
  const lowerUA = userAgent.toLowerCase();
  const matchedBot = BOT_USER_AGENTS.find(bot => lowerUA.includes(bot));
  return matchedBot || null;
}
