import { createClient } from "@/lib/supabase/server";
import prisma from "@/lib/prisma";
import { exchangeCodeForTokens, getProfile } from "@/lib/linkedin";
import { NextResponse, NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(`${origin}/settings?error=linkedin_auth_failed`);
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${origin}/login`);
  }

  try {
    const tokens = await exchangeCodeForTokens(code);
    const profile = await getProfile(tokens.accessToken);

    await prisma.user.update({
      where: { id: user.id },
      data: {
        linkedinAccessToken: tokens.accessToken,
        linkedinRefreshToken: tokens.refreshToken,
        linkedinProfileId: profile.id,
        linkedinProfileUrl: profile.profileUrl,
      },
    });

    return NextResponse.redirect(`${origin}/settings?linkedin=connected`);
  } catch (err) {
    console.error("LinkedIn OAuth error:", err);
    return NextResponse.redirect(`${origin}/settings?error=linkedin_token_exchange_failed`);
  }
}
