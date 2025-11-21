"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

export default function DashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const loginStatus = searchParams.get("login");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUserAndToast = async () => {
      const session = await authClient.getSession();

      if (!session) {
        router.push("/"); // redirect if not logged in
        return;
      }

      // User is logged in, show toast if just signed in
      if (loginStatus === "success") {
        toast.success("Signed in successfully", { duration: 4000 });
        window.history.replaceState({}, document.title, "/dashboard"); // remove ?login=success
      }

      setLoading(false); // allow access
    };

    checkUserAndToast();
  }, [loginStatus, router]);

  {
    /*
    useEffect(() => {
    if (loginStatus === "success") {
      toast.success("Signed in successfully", {
        duration: 4000,
      });
    }
  }, [loginStatus]);

  useEffect(() => {
    const checkUser = async () => {
      const session = await authClient.getSession(); // checks if user is logged in
      if (!session) router.push("/"); // redirect if not logged in
      else setLoading(false); // allow access
    };
    checkUser();
  }, []);*/
  }

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl font-medium">Loading...</p>
      </div>
    );

  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold">Welcome to your dashboard!</h1>
    </div>
  );
}
