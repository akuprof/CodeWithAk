'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Eye, Loader2, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type PreviewWindowProps = {
  code: string;
  isLoading: boolean;
};

export default function PreviewWindow({ code, isLoading }: PreviewWindowProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2 font-headline font-semibold">
          <Eye />
          Live Preview
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
        </div>
      </CardHeader>
      <CardContent className="flex-1 bg-muted/20 rounded-b-lg p-2">
        <div className="bg-white h-full w-full rounded-md shadow-inner flex items-center justify-center p-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin" />
              <span className="mt-2">Rendering preview...</span>
            </div>
          ) : code ? (
            <div className="w-full h-full relative">
              <Image
                src="https://placehold.co/800x600.png"
                alt="Application Preview"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="rounded-md object-cover"
                data-ai-hint="application user interface"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-md">
                <Alert variant="default" className="max-w-md bg-background/80 backdrop-blur-sm">
                  <Info className="h-4 w-4" />
                  <AlertTitle>Simulated Preview</AlertTitle>
                  <AlertDescription>
                    This is a placeholder for the live preview. Export and run the code locally to see your component in action.
                  </AlertDescription>
                </Alert>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <p className="mb-2">Your application preview will appear here.</p>
              <p className="text-sm">Start by describing your UI in the control panel.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
