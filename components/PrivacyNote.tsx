/** Short notice above a form's submit button. Opens in a new tab so a half-filled form isn't lost. */
export function PrivacyNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-black/60 ${className}`}>
      Our{" "}
      <a href="/privacy" target="_blank" className="font-semibold text-brand underline">
        privacy policy
        <span className="sr-only"> (opens in a new tab)</span>
      </a>{" "}
      explains how we use the details you send.
    </p>
  );
}
