import Image from "next/image";
import Link from "next/link";
import Menu from "@/app/components/Menu";
import Navbar from "@/app/components/Navbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen flex">
      {/* left */}
      <div className=" w-[14%] md:w-[8%] lg:w-[16%] p-2">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 lg:justify-start "
        >
          <Image src="/logo.png" alt="logo" width={32} height={32} />
          <span className="hidden lg:block font-bold">Ngu School</span>
        </Link>
        <Menu />
      </div>
      {/* RIGHT */}
      <div className=" w-[86%] md:w-[92%] lg:w-[84%] bg-[#F7F8FA] overflow-scroll">
        <Navbar />
        {children}
      </div>
    </div>
  );
}
