export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-muted/50 to-background">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight">AgentHub</h1>
        <p className="text-sm text-muted-foreground">
          Deploy AI Agent Teams in Minutes
        </p>
      </div>
      {children}
    </div>
  );
}
