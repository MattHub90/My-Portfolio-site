import { redirect } from "next/navigation";
import { profile } from "@/data/profile";

// yoursite.com/cv → opens your CV.
// (redirect() adds the static build's sub-folder by itself, so no asset() here)
export default function CvRedirect() {
  redirect(profile.cv);
}
