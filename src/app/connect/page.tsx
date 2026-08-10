import { redirect } from "next/navigation";

// The connect box now lives on the homepage itself. This route just catches
// old links/bookmarks instead of 404ing.
export default function ConnectPage() {
  redirect("/");
}
