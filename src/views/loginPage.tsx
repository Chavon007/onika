"use client";

import { Suspense } from "react";
import Button from "@/component/button";
import auth from "@/api/auth";
import { Form } from "@/component/form";
import { InputField } from "@/component/inputField";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { loginFormDTO, loginSchema } from "../schema/userSchema";
import logo from "../../public/logo1.png";
import Link from "next/link";
import { IoIosArrowRoundBack } from "react-icons/io";

const features = [
  {
    title: "Escrow-Protected Payments",
    desc: "Funds held until job confirmed done",
    icon: "🔒",
  },
  {
    title: "NIN/BVN Verified Artisans",
    desc: "Every artisan identity-checked before approval",
    icon: "✅",
  },
  {
    title: "Behavioral Trust Score",
    desc: "Real ratings + completion rate on every profile",
    icon: "🌟",
  },
  {
    title: "Masked Phone Numbers",
    desc: "Contact stays inside the platform, no bypass",
    icon: "📱",
  },
];

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { mutate, isPending } = auth.useLoginMutation();

  const reason = searchParams.get("reason");
  const next = searchParams.get("next");
  // internal paths only, to prevent open-redirect abuse
  const safeNext =
    next && next.startsWith("/") && !next.startsWith("//") ? next : null;

  const onSubmit = (data: loginFormDTO) => {
    mutate(data, {
      onSuccess: (user) => {
        router.push(user.isVerified ? (safeNext ?? "/dashboard") : "/verify");
      },
    });
  };

  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <div className="w-full flex min-h-screen">
        {/* LEFT PANEL */}
        <div className="hidden md:block w-1/2 min-h-screen relative bg-main p-9 border-r border-border">
          {/* Logo */}
          <div className="flex w-[80%] mx-auto items-center gap-2">
            <Image src={logo} alt="onika" width={40} height={40} />
            <h2 className="font-heading text-3xl font-bold text-white">
              Onika
            </h2>
          </div>

          {/* Content */}
          <div className="w-[80%] mx-auto flex flex-col mt-7">
            <h2 className="w-[450px] text-4xl font-semibold font-heading text-white">
              Nigeria&apos;s most trusted artisan marketplace
            </h2>

            <p className="font-sans mt-4 text-xs text-white/60 font-medium">
              Verified professionals. Escrow-protected payments. Zero scam risk.
            </p>

            <div className="flex flex-col gap-5 mt-5 p-2">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="flex gap-3 bg-white/10 rounded-2xl p-3"
                >
                  <h6 className="text-xl">{f.icon}</h6>

                  <p className="flex flex-col gap-1 text-white">
                    <strong className="font-heading text-base font-bold">
                      {f.title}
                    </strong>

                    <span className="text-sm text-white/60 font-sans font-light">
                      {f.desc}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 bg-background flex flex-col gap-2 items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-md">
            {/* Back Link */}
            <Link
              href="/"
              className="flex items-center gap-1 mb-8 font-sans text-sm font-medium text-text hover:text-accent transition-colors"
            >
              <IoIosArrowRoundBack className="text-2xl" />
              Back
            </Link>

            {/* Reason banners */}
            {reason === "login-required" && (
              <p className="mb-4 rounded-lg bg-accent/10 px-3 py-2 font-sans text-sm text-accent">
                Please log in first to see artisans.
              </p>
            )}
            {reason === "expired" && (
              <p className="mb-4 rounded-lg bg-red-500/10 px-3 py-2 font-sans text-sm text-red-500">
                Your session expired. Please log in again.
              </p>
            )}

            {/* Header */}
            <div className="flex flex-col gap-2">
              <h3 className="text-4xl text-muted font-heading font-bold">
                Welcome back
              </h3>

              <div className="flex items-center gap-2 text-xs">
                <p className="text-text font-light font-sans text-sm">
                  Don&apos;t have an account?
                </p>

                <Link
                  className="text-accent font-sans font-bold text-sm hover:underline"
                  href="/signup"
                >
                  Sign up here
                </Link>
              </div>
            </div>

            {/* Form */}
            <div className="w-full mt-3">
              <Form
                className="flex flex-col gap-3"
                onSubmit={onSubmit}
                schema={loginSchema}
              >
                {(methods) => (
                  <>
                    <InputField
                      label="Email"
                      type="email"
                      placeholder="test@example.com"
                      registration={methods.register("email")}
                      error={methods.formState.errors.email}
                    />

                    <InputField
                      label="Password"
                      type="password"
                      placeholder="********"
                      registration={methods.register("password")}
                      error={methods.formState.errors.password}
                    />

                    <Link
                      href="/forgot"
                      className="font-sans text-xs font-light text-accent hover:text-accent/90"
                    >
                      Forgot Password?
                    </Link>

                    <Button
                      type="submit"
                      isLoading={isPending}
                      loadingText="Logging in..."
                    >
                      Login
                    </Button>
                  </>
                )}
              </Form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}