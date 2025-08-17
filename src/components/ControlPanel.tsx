'use client';

import type { Dispatch, SetStateAction } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2 } from 'lucide-react';

type ControlPanelProps = {
  activeTab: 'generate' | 'refactor';
  setActiveTab: (tab: 'generate' | 'refactor') => void;
  description: string;
  setDescription: Dispatch<SetStateAction<string>>;
  onGenerate: () => void;
  refactorInstructions: string;
  setRefactorInstructions: Dispatch<SetStateAction<string>>;
  onRefactor: () => void;
  isLoading: boolean;
  suggestions: string[];
};

export default function ControlPanel({
  activeTab,
  setActiveTab,
  description,
  setDescription,
  onGenerate,
  refactorInstructions,
  setRefactorInstructions,
  onRefactor,
  isLoading,
  suggestions,
}: ControlPanelProps) {
  return (
    <div className="p-2 h-full flex flex-col gap-4">
      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as 'generate' | 'refactor')}
        className="flex flex-col flex-grow"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="generate">Generate</TabsTrigger>
          <TabsTrigger value="refactor">Refactor</TabsTrigger>
        </TabsList>
        <TabsContent value="generate" className="flex-grow flex flex-col gap-4 mt-4">
          <Card className="flex-grow flex flex-col">
            <CardHeader>
              <CardTitle>Describe your UI</CardTitle>
              <CardDescription>Tell our AI what you want to build.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
              <Textarea
                placeholder="e.g., A login page with email and password fields, a submit button, and a link to reset password."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="flex-grow text-base"
                disabled={isLoading}
              />
              <Button onClick={onGenerate} disabled={isLoading} className="mt-4 w-full">
                {isLoading && activeTab === 'generate' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Generate Code
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="refactor" className="flex-grow flex flex-col gap-4 mt-4">
          <Card className="flex-grow flex flex-col">
            <CardHeader>
              <CardTitle>Refactor with Chat</CardTitle>
              <CardDescription>Instruct the AI to modify the code.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
              <Textarea
                placeholder="e.g., Add a 'Remember me' checkbox below the password field."
                value={refactorInstructions}
                onChange={(e) => setRefactorInstructions(e.target.value)}
                className="flex-grow text-base"
                disabled={isLoading}
              />
              <Button onClick={onRefactor} disabled={isLoading} className="mt-4 w-full">
                {isLoading && activeTab === 'refactor' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Refactor Code
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      {suggestions.length > 0 && !isLoading && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-headline">
              <Lightbulb className="text-yellow-400" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span>-</span>
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
