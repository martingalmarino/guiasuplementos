import { LibraryView, libraryMetadata } from "@/components/LibraryPage";

const slug = "politica-editorial";

export function generateMetadata() {
  return libraryMetadata(slug);
}

export default function Page() {
  return <LibraryView slug={slug} />;
}
