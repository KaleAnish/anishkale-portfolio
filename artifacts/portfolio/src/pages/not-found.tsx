export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-background">
      <p className="font-mono text-primary text-lg">404</p>
      <h1 className="text-3xl font-bold mt-2">This page doesn't exist</h1>
      <p className="text-muted-foreground mt-3">The link may be old or mistyped.</p>
      <a
        href="/"
        className="mt-8 px-5 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/85 transition-colors text-sm font-medium"
      >
        Go to the homepage
      </a>
    </main>
  );
}
