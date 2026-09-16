import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MediCon - Gestão de Glosas e Auditoria Hospitalar',
  description: 'Gestão inteligente de glosas, auditoria e integrações hospitalares',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-50">
        {children}
      </body>
    </html>
  );
}
