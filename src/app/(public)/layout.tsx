import SplashScreen from "@/components/SplashScreen";
import SmoothScroll from "@/components/SmoothScroll";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#1A1D24] selection:bg-[#d4af63]/30 selection:text-[#1A1D24]">
      <SmoothScroll />
      <SplashScreen />
      {children}
    </div>
  );
}