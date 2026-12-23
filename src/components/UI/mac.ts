// Shared macOS surface styles, so every app window reads as one system.
export const mac = {
  window: 'bg-white dark:bg-[#1E1E20] text-[#1D1D1F] dark:text-[#F5F5F7]',
  toolbar: 'bg-[#F6F6F6] dark:bg-[#2A2A2C] border-b border-black/10 dark:border-black/40',
  sidebar: 'bg-[#F1F1F3] dark:bg-[#262628] border-r border-black/10 dark:border-black/40',
  secondary: 'text-black/60 dark:text-white/60',
  hairline: 'border-black/10 dark:border-white/10',
  group: 'rounded-xl bg-black/[0.035] dark:bg-white/[0.06]',
  button:
    'h-8 px-3.5 rounded-lg bg-black/[0.07] hover:bg-black/[0.12] dark:bg-white/[0.12] dark:hover:bg-white/[0.18] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF]',
  primary:
    'h-8 px-3.5 rounded-lg bg-[#0A6CFF] hover:bg-[#005FE8] text-white text-[13px] font-medium inline-flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A6CFF] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1E1E20]',
  link: 'text-[#0060DF] dark:text-[#5AA5FF] hover:underline',
};

const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
export const searchShortcut = isMac ? '⌘K' : 'Ctrl K';
export const optionKey = (key: string) => (isMac ? `⌥${key}` : `Alt ${key}`);
