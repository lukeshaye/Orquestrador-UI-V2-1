import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Copy, Check } from 'lucide-react';

interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  language?: string;
  readOnly?: boolean;
  showCopyButton?: boolean;
  placeholder?: string;
  height?: string;
}

export default function CodeEditor({
  value,
  onChange,
  language = 'typescript',
  readOnly = false,
  showCopyButton = false,
  placeholder,
  height = '300px'
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (value) {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative border border-gray-300 rounded-md overflow-hidden">
      {showCopyButton && (
        <div className="absolute top-2 right-2 z-10">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1 px-2 py-1 bg-gray-800 text-white text-xs rounded hover:bg-gray-700 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" />
                <span>Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>
      )}
      
      <Editor
        height={height}
        defaultLanguage={language}
        value={value || ''}
        onChange={(val) => onChange?.(val || '')}
        options={{
          readOnly,
          minimap: { enabled: false },
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          theme: 'vs-light',
          fontSize: 14,
          wordWrap: 'on',
          placeholder: placeholder
        }}
      />
    </div>
  );
}
