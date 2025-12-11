import logo from "@/assets/logo.png";

export default function GlobalLoading() {
  return (
    <div className="w-[100vw bg-muted flex h-[100vh] flex-col items-center justify-center">
      <div className="mb-15 flex items-center gap-4 animate-bounce">
        <img className="w-10" src={logo} alt="한입로그 로고" />
        <div className="text-2xl font-bold">한입 로그</div>
      </div>
    </div>
  );
}
