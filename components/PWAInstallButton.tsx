'use client';

import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export default function PWAInstallButton() {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const displayMode = window.matchMedia('(display-mode: standalone)');
    const standalone =
      displayMode.matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    setInstalled(standalone);
    setIsIOS(
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    );

    const onDisplayModeChange = (event: MediaQueryListEvent) => setInstalled(event.matches);
    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setShowInstructions(false);
    };

    if (typeof displayMode.addEventListener === 'function') {
      displayMode.addEventListener('change', onDisplayModeChange);
    } else {
      displayMode.addListener(onDisplayModeChange);
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker.register('/sw.js').catch((error: unknown) => {
        console.warn('PhysicsCalc offline support could not be started.', error);
      });
    }

    return () => {
      if (typeof displayMode.removeEventListener === 'function') {
        displayMode.removeEventListener('change', onDisplayModeChange);
      } else {
        displayMode.removeListener(onDisplayModeChange);
      }
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  if (installed) return null;

  const handleInstall = async () => {
    if (!installPrompt) {
      setShowInstructions(true);
      return;
    }

    try {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === 'accepted') setInstalled(true);
    } catch {
      setShowInstructions(true);
    } finally {
      setInstallPrompt(null);
    }
  };

  return (
    <>
      <button className="btn-ghost btn-install" type="button" onClick={handleInstall}>
        Install app
      </button>

      {showInstructions && (
        <div className="overlay" onMouseDown={() => setShowInstructions(false)}>
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <h2 id="install-title">Install PhysicsCalc</h2>
            {isIOS ? (
              <p className="sub">
                In Safari, tap <strong>Share</strong>, then choose <strong>Add to Home Screen</strong>.
              </p>
            ) : (
              <p className="sub">
                Open your browser menu and choose <strong>Install app</strong> or{' '}
                <strong>Add to Home Screen</strong>. If that option is missing, try Chrome or Edge.
              </p>
            )}
            <button className="modal-close" type="button" onClick={() => setShowInstructions(false)}>
              Got it
            </button>
          </section>
        </div>
      )}
    </>
  );
}
