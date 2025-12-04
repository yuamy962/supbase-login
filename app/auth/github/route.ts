import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const next = request.nextUrl.searchParams.get("next") ?? "/protected";

  // 这里使用环境变量配置站点 URL，线上环境请在 .env / Vercel 中设置
  // 例如：NEXT_PUBLIC_SITE_URL=https://your-domain.com
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: `${siteUrl}/auth/callback?next=${encodeURIComponent(next)}`,
      skipBrowserRedirect: true,
    },
  });

  if (error) {
    redirect(`/auth/error?error=${encodeURIComponent(error.message)}`);
  }

  if (!data.url) {
    redirect(`/auth/error?error=${encodeURIComponent("Missing OAuth URL")}`);
  }

  redirect(data.url);
}


