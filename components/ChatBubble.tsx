
import React from 'react';
import type { ChatMessage } from '../types';
import { BRANDING } from '../constants';
import { UserIcon } from './Icons';
import ReactMarkdown from 'https://esm.sh/react-markdown@9';
import remarkGfm from 'https://esm.sh/remark-gfm@4';
import { CodeBlock } from './CodeBlock';

interface ChatBubbleProps {
  message: ChatMessage;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isModel = message.role === 'model';

  const bubbleClasses = isModel
    ? 'ai-message bg-ai-message-bg text-brand-text border border-ai-message-border'
    : 'bg-secondary text-white';

  const layoutClasses = isModel ? 'justify-start' : 'justify-end';

  return (
    <div className={`flex items-start gap-3 ${layoutClasses}`}>
      {isModel && (
        <img
          src={BRANDING.brand.chatbot.avatar}
          alt="Chatbot Avatar"
          className="w-10 h-10 rounded-full shadow-md"
        />
      )}
      <div
        className={`max-w-xl lg:max-w-3xl rounded-xl px-4 py-3 shadow-md ${bubbleClasses}`}
      >
         <div className="prose prose-sm max-w-none prose-p:my-2 prose-headings:text-secondary prose-blockquote:border-l-primary prose-blockquote:text-brand-text-light prose-strong:text-brand-text">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    code({node, className, children, ...props}) {
                        const match = /language-(\w+)/.exec(className || '')
                        return match ? (
                        <CodeBlock language={match[1]}>
                            {String(children).replace(/\n$/, '')}
                        </CodeBlock>
                        ) : (
                        <code className="font-mono font-bold text-secondary bg-secondary/10 px-1.5 py-0.5 rounded-md" {...props}>
                            {children}
                        </code>
                        )
                    }
                }}
            >
                {message.content}
            </ReactMarkdown>
         </div>
      </div>
      {!isModel && (
         <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-secondary shadow-md">
            <UserIcon />
         </div>
      )}
    </div>
  );
};
