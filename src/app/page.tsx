import { resolveIdentityID } from "@/lib/identities/resolveIdentityID";

export default async function Home() {
  const userID = await resolveIdentityID();
  return (
    <div>
      {userID}
    </div>
  );
}
