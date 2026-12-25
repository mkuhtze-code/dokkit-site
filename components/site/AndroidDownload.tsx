/** The latest Android build, published by the task-manager repo. */
export const ANDROID_APK_URL =
  'https://github.com/mkuhtze-code/task-manager/releases/download/android-latest/dokkit-android.apk';

export function AndroidDownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 4v11" />
      <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
      <path d="M5 19.5h14" />
    </svg>
  );
}

/** A real anchor to the APK file. Works without JavaScript. */
export function AndroidDownloadLink({
  className = '',
  shortLabel,
}: Readonly<{ className?: string; shortLabel?: string }>) {
  return (
    <a
      href={ANDROID_APK_URL}
      download="dokkit-android.apk"
      type="application/vnd.android.package-archive"
      className={className}
      aria-label="Download for Android (APK)"
    >
      <AndroidDownloadIcon />
      <span className="android-download-long">Download for Android</span>
      {shortLabel ? <span className="android-download-short">{shortLabel}</span> : null}
    </a>
  );
}

export function AndroidInstallNote({ className = 'android-download-note' }: Readonly<{ className?: string }>) {
  return (
    <p className={className}>
      Open the file on your Android phone. If Android asks, allow install from this browser. Needs
      Android 8.0 or newer. The app always shows the live Dokkit app, so it updates as Dokkit
      updates.
    </p>
  );
}
