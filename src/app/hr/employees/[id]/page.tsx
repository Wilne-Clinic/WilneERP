interface EmployeeDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function EmployeeDetailPage({ params }: EmployeeDetailPageProps) {
  const { id } = await params;

  return (
    <main className="p-6">
      <h1 className="text-lg font-semibold text-foreground">Employee Detail</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Employee ID: <span className="font-mono text-foreground">{id}</span>
      </p>
    </main>
  );
}
