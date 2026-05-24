export default function WappLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen bg-background">
      <aside className="hidden md:flex w-20 bg-sidebar border-r border-sidebar-border flex-col items-center shrink-0">

      </aside>
      {children}
    </div>
  );
}
