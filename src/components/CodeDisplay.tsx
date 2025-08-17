'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clipboard, Code, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';

type CodeDisplayProps = {
  code: string;
  isLoading: boolean;
};

export default function CodeDisplay({ code, isLoading }: CodeDisplayProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    if (!code) return;
    navigator.clipboard.writeText(code);
    toast({ title: 'Copied!', description: 'Code has been copied to your clipboard.' });
  };

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 font-headline">
          <Code />
          Generated Code
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={handleCopy} disabled={!code}>
          <Clipboard className="h-4 w-4" />
          <span className="sr-only">Copy code</span>
        </Button>
      </CardHeader>
      <CardContent className="flex-1 relative min-h-0">
        <ScrollArea className="absolute inset-0">
          <pre className="p-4 text-sm font-code h-full">
            {isLoading ? (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <Loader2 className="mr-2 h-8 w-8 animate-spin" />
                <span>Generating your code...</span>
              </div>
            ) : code ? (
              <code>{code}</code>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                Your generated code will appear here.
              </div>
            )}
          </pre>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
