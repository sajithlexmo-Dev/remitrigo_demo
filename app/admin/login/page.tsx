import Image from "next/image";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = { title: "Admin sign in" };

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-5 py-16">
      <div className="w-full max-w-sm rounded-[2rem] bg-white p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/5 sm:p-10">
        <Image src="/logo-icon.png" alt="" width={212} height={212} className="h-12 w-12" />
        <h1 className="mt-6 text-2xl font-semibold">Admin sign in</h1>
        <p className="mt-1 text-black/60">Manage careers positions and applications.</p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
