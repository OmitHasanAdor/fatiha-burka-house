import SignUpClient from "./SignUpClient";

export const metadata = {
  title: "Sign Up | Fatiha Burka House",
  description:
    "Create your Fatiha Burka House account — grace in every fold.",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return <SignUpClient />;
}