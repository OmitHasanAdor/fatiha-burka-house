import SignInClient from "./SignInClient";

export const metadata = {
  title: "Sign In | Fatiha Burka House",
  description: "Sign in to your Fatiha Burka House account.",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return <SignInClient />;
}