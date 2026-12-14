import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
