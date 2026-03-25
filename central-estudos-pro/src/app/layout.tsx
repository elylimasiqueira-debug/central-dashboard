export const metadata = {
  title: "Central de Estudos",
  description: "Dashboard de produtividade",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  );
}