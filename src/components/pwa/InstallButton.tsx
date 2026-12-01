"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { Download } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
};

const noSubscribe = () => () => {};

/**
 * "Install app" button. It appears only when the visitor can install the
 * site: on Chrome, Edge and Android it opens the browser's install prompt;
 * on iPhone and iPad (Safari has no prompt) it shows the Share steps.
 * It stays hidden once the site is already installed.
 *
 * variant "header" is the red button in the top bar (an icon only on small
 * phones, icon and text from the "sm" size up). variant "footer" is a quiet
 * outline button for the page footer.
 */
export function InstallButton({
  variant = "footer",
}: {
  variant?: "header" | "footer";
}) {
  const [promptEvent, setPromptEvent] =
    useState<InstallPromptEvent | null>(null);
  const [justInstalled, setJustInstalled] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const isIos = useSyncExternalStore(
    noSubscribe,
    () => /iphone|ipad|ipod/i.test(navigator.userAgent),
    () => false
  );

  const isInstalled = useSyncExternalStore(
    noSubscribe,
    () =>
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true,
    () => false
  );

  useEffect(() => {
    function onPrompt(event: Event) {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    }

    function onInstalled() {
      setPromptEvent(null);
      setJustInstalled(true);
    }

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (isInstalled || justInstalled) {
    return null;
  }

  if (!promptEvent && !isIos) {
    return null;
  }

  async function handleClick() {
    if (promptEvent) {
      await promptEvent.prompt();
      setPromptEvent(null);
      return;
    }

    setShowHelp((current) => !current);
  }

  const isHeader = variant === "header";

  return (
    <span className="relative">
      <button
        type="button"
        onClick={handleClick}
        aria-label="Install the Venuvella app"
        className={
          isHeader
            ? "inline-flex size-10 items-center justify-center gap-2 rounded-full bg-[#d92d20] text-[11px] font-semibold uppercase tracking-[0.11em] text-white shadow-sm transition hover:bg-[#b42318] sm:max-xl:size-auto sm:max-xl:min-h-[42px] sm:max-xl:px-5 2xl:size-auto 2xl:min-h-[42px] 2xl:px-5"
            : "rounded-full border border-[var(--ink)] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] transition hover:bg-[var(--ink)] hover:text-white"
        }
      >
        {isHeader && (
          <Download aria-hidden="true" size={16} strokeWidth={2} />
        )}

        <span
          className={
            isHeader
              ? "hidden whitespace-nowrap sm:max-xl:inline 2xl:inline"
              : undefined
          }
        >
          Install app
        </span>
      </button>

      {showHelp && (
        <span
          role="note"
          className={
            isHeader
              ? "absolute right-0 top-full z-50 mt-3 block w-64 rounded-xl border border-[var(--line)] bg-white p-4 text-left text-[12px] normal-case leading-5 tracking-normal text-[var(--ink)] shadow-xl"
              : "absolute bottom-full right-0 z-50 mb-3 block w-64 rounded-xl border border-[var(--line)] bg-white p-4 text-left text-[12px] normal-case leading-5 tracking-normal text-[var(--ink)] shadow-xl"
          }
        >
          To install Venuvella, open this page in Safari, tap the{" "}
          <strong>Share</strong> button, then choose{" "}
          <strong>Add to Home Screen</strong>.
        </span>
      )}
    </span>
  );
}
