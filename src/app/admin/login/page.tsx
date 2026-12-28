import { site } from '@/config/site';
import { LoginForm } from './LoginForm';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-tint px-5 py-12">
      <div className="w-full max-w-md rounded-md border border-line bg-white p-6 sm:p-10">
        <h1 className="text-2xl">Log in</h1>
        <p className="mt-2">{site.name} website admin</p>
        <LoginForm />
      </div>
    </main>
  );
}
