import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight">
          Create your account
        </h2>
        <p className="text-muted-foreground">
          Start planning your Sri Lankan adventure in minutes.
        </p>
      </div>
      <RegisterForm />
    </div>
  );
}