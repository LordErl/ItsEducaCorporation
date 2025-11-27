import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DrillDownModal({ open, onClose, title, description, children }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl h-[90vh] p-0 dark:bg-gray-900 dark:border-gray-700">
        <DialogHeader className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk' }}>
                {title}
              </DialogTitle>
              {description && (
                <DialogDescription className="mt-2 dark:text-gray-400">
                  {description}
                </DialogDescription>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DialogHeader>
        <ScrollArea className="h-full px-6 py-4">
          {children}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
