import type { Metadata } from 'next';
import './globals.css';
import { TodoProvider } from '@/context/TodoContext';

export const metadata: Metadata = {
  title: 'TODOネクスト',
  description: 'シンプルで使いやすいタスク管理アプリ',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <TodoProvider>{children}</TodoProvider>
      </body>
    </html>
  );
}
