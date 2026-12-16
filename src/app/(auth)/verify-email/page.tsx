import Link from "next/link";
import crypto from "crypto";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/models/User";

export const dynamic = "force-dynamic";

export default async function VerifyEmailPage(props: {
  searchParams?: Promise<{ token?: string; status?: string }>;
}) {
  const params = (await props.searchParams) ?? {};
  let verified = params.status === "success";
  let message = verified
    ? "Your email address is verified."
    : "This verification link is invalid or has expired.";

  if (params.token && params.token.length >= 16) {
    try {
      await connectDB();
      const tokenHash = crypto
        .createHash("sha256")
        .update(params.token.trim())
        .digest("hex");
      const dbUser = await User.findOne({
        emailVerifyTokenHash: tokenHash,
        emailVerifyExpiresAt: { $gt: new Date() },
      }).select("+emailVerifyTokenHash +emailVerifyExpiresAt");

      if (dbUser) {
        dbUser.emailVerified = true;
        dbUser.emailVerifiedAt = new Date();
        dbUser.emailVerifyTokenHash = undefined;
        dbUser.emailVerifyExpiresAt = undefined;
        await dbUser.save();
        verified = true;
        message = "Your email address has been verified successfully!";
      }
    } catch {
      verified = false;
    }
  }

  return (
    <Card className="text-center">
      <CardHeader className="space-y-2">
        <div
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${
            verified
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : "bg-destructive/15 text-destructive"
          }`}
        >
          {verified ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <XCircle className="h-6 w-6" />
          )}
        </div>
        <CardTitle>{verified ? "Email Verified" : "Verification Failed"}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm text-muted-foreground">
        <p>{message}</p>
        <Button className="w-full" asChild>
          <Link href="/login">Continue to Sign In</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
