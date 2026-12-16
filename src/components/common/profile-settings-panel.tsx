"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { CheckCircle2, KeyRound, Loader2, MailCheck, Save, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Avatar } from "@/components/ui/avatar";
import { useUiLocale } from "@/components/common/locale-provider";
import {
  FileUploadField,
  type UploadedFileValue,
} from "@/components/common/file-upload-field";

interface ProfileSettingsPanelProps {
  initialUser: {
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    role: string;
    status: string;
    enrollmentNumber?: string;
    emailVerified?: boolean;
  };
}

export function ProfileSettingsPanel({
  initialUser,
}: ProfileSettingsPanelProps) {
  const { update } = useSession();
  const { tp, ts } = useUiLocale();
  const [name, setName] = useState(initialUser.name);
  const [phone, setPhone] = useState(initialUser.phone || "");
  const [avatarFile, setAvatarFile] = useState<UploadedFileValue | null>(
    initialUser.avatar
      ? {
          fileKey: initialUser.avatar,
          fileName: "profile-photo",
          fileSize: 0,
          mimeType: "image/png",
        }
      : null
  );
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);
  const [sendingVerify, setSendingVerify] = useState(false);

  async function handleSendVerification() {
    setSendingVerify(true);
    try {
      const res = await fetch("/api/auth/verify-email", { method: "POST" });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not send verification email");
        return;
      }
      toast.success(payload.message || "Verification request processed");
    } finally {
      setSendingVerify(false);
    }
  }

  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          avatar: avatarFile?.fileKey || "",
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not update profile");
        return;
      }
      await update({
        name: name.trim(),
        image: avatarFile?.fileKey || null,
      });
      toast.success(tp("profileSaveSuccess"));
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSave(e: React.FormEvent) {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      toast.error("New passwords do not match");
      return;
    }
    setSavingPassword(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "changePassword",
          currentPassword,
          newPassword,
          confirmNewPassword,
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not update password");
        return;
      }
      toast.success("Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              {tp("profileCardTitle")}
            </CardTitle>
            <div className="flex gap-1.5">
              <Badge variant="outline">{initialUser.role}</Badge>
              <Badge variant="success">{ts(initialUser.status)}</Badge>
            </div>
          </div>
          <CardDescription className="line-clamp-1 md:line-clamp-none">
            {tp("profileCardDesc")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileSave} className="space-y-2.5 md:space-y-4">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/25 p-2.5 md:p-3">
              <Avatar
                src={avatarFile?.fileKey || initialUser.avatar}
                name={name}
                className="h-12 w-12 md:h-14 md:w-14 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <FileUploadField
                  label={tp("profileAvatarLabel")}
                  category="avatars"
                  accept="image/jpeg,image/png,image/webp"
                  value={avatarFile}
                  onUploaded={setAvatarFile}
                  helperText={tp("profileAvatarHelper")}
                />
              </div>
            </div>

            <div className="space-y-1 md:space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor="prof-email" className="text-xs md:text-sm">
                  {tp("profileEmail")}
                </Label>
                {initialUser.emailVerified ? (
                  <Badge variant="success" className="gap-1 text-[10px]">
                    <CheckCircle2 className="h-3 w-3" />
                    {tp("profileVerified")}
                  </Badge>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={sendingVerify}
                    onClick={() => void handleSendVerification()}
                    className="h-7 px-2.5 text-[11px]"
                  >
                    {sendingVerify ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <MailCheck className="h-3 w-3 text-primary" />
                    )}
                    {tp("profileVerifyEmail")}
                  </Button>
                )}
              </div>
              <Input id="prof-email" value={initialUser.email} disabled />
            </div>

            {initialUser.enrollmentNumber ? (
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="prof-enr" className="text-xs md:text-sm">
                  {tp("profileEnrollmentNumber")}
                </Label>
                <Input
                  id="prof-enr"
                  value={initialUser.enrollmentNumber}
                  disabled
                  className="font-mono"
                />
              </div>
            ) : null}

            <div className="grid gap-2.5 md:gap-4 md:grid-cols-2">
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="prof-name" className="text-xs md:text-sm">
                  {tp("profileFullName")}
                </Label>
                <Input
                  id="prof-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  minLength={2}
                />
              </div>

              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="prof-phone" className="text-xs md:text-sm">
                  {tp("profilePhone")}
                </Label>
                <Input
                  id="prof-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={tp("profilePhonePlaceholder")}
                />
              </div>
            </div>

            <Button type="submit" disabled={savingProfile} className="max-md:w-full">
              {savingProfile ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {tp("profileSaveButton")}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-primary" />
            {tp("profilePasswordSection")}
          </CardTitle>
          <CardDescription className="line-clamp-1 md:line-clamp-none">
            {tp("profilePasswordDesc")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handlePasswordSave} className="space-y-2.5 md:space-y-4">
            <div className="space-y-1 md:space-y-2">
              <Label htmlFor="pw-cur" className="text-xs md:text-sm">
                {tp("profileCurrentPassword")}
              </Label>
              <Input
                id="pw-cur"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-4">
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="pw-new" className="text-xs md:text-sm">
                  {tp("profileNewPassword")}
                </Label>
                <Input
                  id="pw-new"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  minLength={6}
                  required
                />
              </div>
              <div className="space-y-1 md:space-y-2">
                <Label htmlFor="pw-conf" className="text-xs md:text-sm">
                  {tp("profileConfirmShort")}
                </Label>
                <Input
                  id="pw-conf"
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  minLength={6}
                  required
                />
              </div>
            </div>
            <Button type="submit" disabled={savingPassword} className="max-md:w-full">
              {savingPassword ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <KeyRound className="h-4 w-4" />
              )}
              {tp("profileUpdatePassword")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
