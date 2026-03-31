


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main>
        <p className="bg-red-300">Navbar</p>
        {children}
        <p className="bg-green-400">Footer</p>
    </main>
  );
}