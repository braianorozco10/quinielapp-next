import "./globals.css";

export const metadata = {
  title: "Quinielapp - Tu Plataforma de Quinielas Deportivas",
  description: "Compite con tus amigos en las mejores quinielas de fútbol. Diseña grupos, sigue los marcadores y escala en las tablas de posiciones de forma sofisticada.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
