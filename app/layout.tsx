import "./globals.css";
import NavigationComponent from "../components/Navigation.jsx";
import RedirectHandler from "../utils/routerHooks"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        <NavigationComponent />
        <RedirectHandler />
        {children}
        </body>
    </html>
  );
}
