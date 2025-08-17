'use client';

import { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar';
import ControlPanel from '@/components/ControlPanel';
import CodeDisplay from '@/components/CodeDisplay';
import PreviewWindow from '@/components/PreviewWindow';
import { generateFrontendCode } from '@/ai/flows/generate-frontend-code';
import { refactorCodeWithChat } from '@/ai/flows/refactor-code-with-chat';
import { useToast } from '@/hooks/use-toast';
import { Bot, Download, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [description, setDescription] = useState('');
  const [code, setCode] = useState('');
  const [refactorInstructions, setRefactorInstructions] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'generate' | 'refactor'>('generate');

  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!description) {
      toast({
        title: 'Description missing',
        description: 'Please describe the UI you want to generate.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setSuggestions([]);
    setCode('');
    try {
      const result = await generateFrontendCode({ description });
      setCode(result.code);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Generation Failed',
        description: 'An error occurred while generating the code. Please try again.',
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };

  const handleRefactor = async () => {
    if (!code) {
      toast({
        title: 'No Code Found',
        description: 'There is no code to refactor. Please generate some code first.',
        variant: 'destructive',
      });
      return;
    }
    if (!refactorInstructions) {
      toast({
        title: 'Instructions Missing',
        description: 'Please provide instructions for refactoring.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    try {
      const result = await refactorCodeWithChat({
        codebase: code,
        instructions: refactorInstructions,
        projectContext: 'A React/Next.js application using TailwindCSS and shadcn/ui components.',
      });
      setCode(result.refactoredCodebase);
      if (result.suggestions) {
        setSuggestions([result.suggestions]);
      }
    } catch (error) {
      console.error(error);
      toast({
        title: 'Refactor Failed',
        description: 'An error occurred while refactoring the code. Please try again.',
        variant: 'destructive',
      });
    }
    setIsLoading(false);
  };

  const handleExport = () => {
    if (!code) {
      toast({ title: 'No Code', description: 'There is no code to export.', variant: 'destructive' });
      return;
    }
    const blob = new Blob([code], { type: 'text/jsx;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CodeWithAk-component.tsx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast({ title: 'Exported!', description: 'Your code has been downloaded.' });
  };

  return (
    <SidebarProvider defaultOpen>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar collapsible="icon" className="max-w-xs xl:max-w-sm 2xl:max-w-md" variant="sidebar">
          <SidebarHeader>
            <div className="flex items-center gap-2 p-2 font-headline">
              <Bot className="w-8 h-8 text-primary shrink-0" />
              <h1 className="text-xl font-bold truncate">CodeWithAk AI</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <ControlPanel
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              description={description}
              setDescription={setDescription}
              onGenerate={handleGenerate}
              refactorInstructions={refactorInstructions}
              setRefactorInstructions={setRefactorInstructions}
              onRefactor={handleRefactor}
              isLoading={isLoading}
              suggestions={suggestions}
            />
          </SidebarContent>
          <SidebarFooter className="p-2 flex-col gap-2">
            <Button variant="outline" onClick={handleExport} disabled={!code || isLoading}>
              <Download className="mr-2" /> Export Code
            </Button>
            <Button variant="outline" disabled>
              <Zap className="mr-2" /> Deploy (Coming Soon)
            </Button>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="flex items-center p-2 border-b h-[61px] shrink-0">
            <SidebarTrigger />
            <h2 className="text-lg font-semibold ml-2">Editor & Preview</h2>
          </header>
          <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 p-4 overflow-auto">
            <CodeDisplay code={code} isLoading={isLoading && !code} />
            <PreviewWindow code={code} isLoading={isLoading} />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
