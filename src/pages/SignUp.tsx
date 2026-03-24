import { SignUp } from "@clerk/react";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
      <h1 className="font-display text-3xl font-bold">First Year Dad.</h1>
      <SignUp
        routing="path"
        path="/sign-up"
        signInUrl="/sign-in"
        forceRedirectUrl="/onboarding"
        appearance={{
          variables: {
            colorPrimary: "#C8933F",
            colorBackground: "#0f1729",
            colorInputBackground: "#1a2540",
            colorText: "#ffffff",
            colorTextSecondary: "#94a3b8",
            colorInputText: "#ffffff",
            borderRadius: "0.5rem",
          }
        }}
      />
    </div>
  );
}
