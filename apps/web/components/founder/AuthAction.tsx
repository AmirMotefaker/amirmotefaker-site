"use client";

// Auth UI intentionally disabled: this public personal-brand site has no
// sign-in backend. Returning null keeps FounderShell render points valid
// without loading any Clerk JavaScript (the previous placeholder Clerk key
// caused "Invalid host" handshake errors that broke the whole page).

type Props = {
  locale?: "fa" | "en";
  variant?: "desktop" | "mobile" | "footer";
  className?: string;
};

export default function AuthAction(_props: Props) {
  return null;
}
