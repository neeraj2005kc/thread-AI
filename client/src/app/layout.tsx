import type { Metadata } from 'next';
import './globals.css';
import ToastProvider from '@/components/ui/ToastProvider';

export const metadata: Metadata = {
  title: 'ThreadVerse AI - Fashion That Understands You',
  description: 'AI-powered fashion e-commerce platform with personalized styling, smart search, and intelligent recommendations.',
  keywords: ['fashion', 'AI', 'e-commerce', 'style', 'clothing', 'recommendations'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                const removeAttr = (el) => {
                  if (el.hasAttribute && el.hasAttribute('bis_skin_checked')) {
                    el.removeAttribute('bis_skin_checked');
                  }
                };
                const observer = new MutationObserver((mutations) => {
                  mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'bis_skin_checked') {
                      removeAttr(mutation.target);
                    } else if (mutation.addedNodes) {
                      mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === 1) {
                          removeAttr(node);
                          node.querySelectorAll('[bis_skin_checked]').forEach(removeAttr);
                        }
                      });
                    }
                  });
                });
                observer.observe(document.documentElement, {
                  attributes: true,
                  childList: true,
                  subtree: true,
                  attributeFilter: ['bis_skin_checked']
                });
              })();
            `,
          }}
        />
      </head>
      <body className="bg-dark-950 text-white antialiased" suppressHydrationWarning>
        <div className="min-h-screen noise-bg" suppressHydrationWarning>
          {children}
        </div>
        <ToastProvider />
      </body>
    </html>
  );
}
