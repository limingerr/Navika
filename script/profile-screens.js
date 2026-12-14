"use client";
import { Suspense } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ProfileView } from "@/components/profile/ProfileView";
import { ProfileEditForm } from "@/components/profile/ProfileEditForm";

export function ProfileScreen() {
  return (
    <AppShell>
      <ProfileView />
    </AppShell>
  );
}

export function EditProfileScreen() {
  return (
    <AppShell>
      <Suspense fallback={null}>
        <ProfileEditForm />
      </Suspense>
    </AppShell>
  );
}
