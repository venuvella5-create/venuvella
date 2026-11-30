"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
};

const noSubscribe = () => () => {};

/**
 * "Install app" button. It appears only when the visitor can install the
 * site: on Chrome, Edge and Android it opens the browser's install prompt;
 * on iPhone and iPad (Safari has no prompt) it shows the Share steps.
 * It stays hidden once the site is already installed.
 */
export function InstallButton() {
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

  return (
    <span className="relative">
      <button
        type="button"
        onClick={handleClick}
        className="rounded-full border border-[var(--ink)] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] transition hover:bg-[var(--ink)] hover:text-white"
      >
        Install app
      </button>

      {showHelp && (
        <span
          role="note"
          className="absolute bottom-full right-0 z-50 mb-3 block w-64 rounded-xl border border-[var(--line)] bg-white p-4 text-left text-[12px] normal-case leading-5 tracking-normal text-[var(--ink)] shadow-xl"
        >
          To install Venuvella, open this page in Safari, tap the{" "}
          <strong>Share</strong> button, then choose{" "}
          <strong>Add to Home Screen</strong>.
        </span>
      )}
    </span>
  );
}
