export default function SiteFooter() {
    return (
      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Blog Platform
        </div>
      </footer>
    );
  }
  