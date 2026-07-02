export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-900 text-white p-4">
        <h2 className="text-lg font-semibold mb-4">Client</h2>
        <nav>{/* Client navigation will go here */}</nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
