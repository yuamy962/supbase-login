import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const errorDescription =
    request.nextUrl.searchParams.get("error_description");
  const next = request.nextUrl.searchParams.get("next") ?? "/protected";

  if (errorDescription) {
    redirect(`/auth/error?error=${encodeURIComponent(errorDescription)}`);
  }

  if (!code) {
    redirect(`/auth/error?error=${encodeURIComponent("Missing OAuth code")}`);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    redirect(`/auth/error?error=${encodeURIComponent(error.message)}`);
  }

  redirect(next);
}


