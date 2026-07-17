import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight">Welcome back</h2>
        <p className="text-muted-foreground">
          Sign in to continue planning your journey.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}