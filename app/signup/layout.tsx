import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo-pages";

// Signup is a real entry/conversion page: give it its own title, description and
// canonical so it indexes cleanly instead of inheriting the homepage canonical.
export const metadata: Metadata = pageMetadata("/signup");

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
