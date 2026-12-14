"use client";
import { Suspense } from "react";
import { AppShell } from "@/src/components/layout/AppShell";
import { ProfileView } from "@/src/components/profile/ProfileView";
import { ProfileEditForm } from "@/src/components/profile/ProfileEditForm";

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
