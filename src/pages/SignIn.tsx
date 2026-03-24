import { SignIn } from "@clerk/react";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
      <h1 className="font-display text-3xl font-bold">First Year Dad.</h1>
      <SignIn
        routing="path"
        path="/sign-in"
        signUpUrl="/sign-up"
        forceRedirectUrl="/home"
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
