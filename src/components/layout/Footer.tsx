function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-4 py-6 sm:px-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-7xl items-center justify-center">
        <div className="flex items-center gap-5">
          <a
            href="https://t.me/wojakcoincommunity"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 transition-colors hover:text-green-500 dark:text-zinc-500 dark:hover:text-green-400"
            aria-label="Telegram"
          >
            <TelegramIcon />
          </a>
          <a
            href="https://x.com/wojaktoken"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 transition-colors hover:text-green-500 dark:text-zinc-500 dark:hover:text-green-400"
            aria-label="X / Twitter"
          >
            <XIcon />
          </a>
          <a
            href="https://etherscan.io/token/0x5026F006B85729a8b14553FAE6af249aD16c9aaB"
            target="_blank"
            rel="noopener noreferrer"
            className="group"
            aria-label="Etherscan"
          >
            <img
              src="/images/etherscan-1.svg"
              alt=""
              className="h-6 w-6 transition-[filter] duration-200 [filter:brightness(0)_opacity(0.4)] dark:[filter:brightness(0)_invert(1)_opacity(0.5)] group-hover:[filter:invert(55%)_sepia(69%)_saturate(470%)_hue-rotate(88deg)_brightness(96%)_contrast(92%)]"
            />
          </a>
          <a
            href="https://github.com/binarydrool/wojakdao"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 transition-colors hover:text-green-500 dark:text-zinc-500 dark:hover:text-green-400"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
