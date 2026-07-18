// import { ProfileCard } from "../components/ProfileCard";
// import { EditProfileForm } from "../components/EditProfileForm";

export function ProfilePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">My Profile</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* <ProfileCard /> */}

        <div className="lg:col-span-2">
          {/* <EditProfileForm /> */}
        </div>
      </div>
    </div>
  );
}