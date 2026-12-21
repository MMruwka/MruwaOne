import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// Używamy popularnego ciemnego motywu (przypominającego VS Code)
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:p-0 prose-pre:m-0 prose-pre:bg-transparent prose-pre:rounded-none text-white">
      <ReactMarkdown
        // Klasy "prose" pochodzą z @tailwindcss/typography
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');

            // Jeśli to duży blok kodu (zawiera enter i określenie języka)
            if (!inline && match) {
              return (
                <div className="rounded-md overflow-hidden my-4 bg-[#1E1E1E]">
                  {/* Pasek nagłówka z nazwą języka i przyciskiem kopiowania */}
                  <div className="bg-white/10 text-gray-300 px-4 py-1.5 text-xs uppercase flex justify-between items-center">
                    <span>{match[1]}</span>
                    <button
                      onClick={() => navigator.clipboard.writeText(String(children))}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                  {/* Właściwe okno z pokolorowanym kodem */}
                  <SyntaxHighlighter
                    {...props}
                    style={vscDarkPlus}
                    language={match[1]}
                    PreTag="div"
                    customStyle={{ margin: 0, padding: '1rem', background: 'transparent', fontSize: '0.875rem' }}
                  >
                    {String(children).replace(/\n$/, '')}
                  </SyntaxHighlighter>
                </div>
              );
            }

            // Jeśli to mały kod wpleciony w środek zdania (inline)
            return (
              <code {...props} className="bg-white/15 text-gray-200 px-1.5 py-0.5 rounded-md text-sm font-mono before:content-none after:content-none">
                {children}
              </code>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;