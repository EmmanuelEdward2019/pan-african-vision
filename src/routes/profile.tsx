import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import profilePdf from "@/assets/PAN AFRICAN WOMEN PROJECT.pdf";

// Load the worker from CDN
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export const Route = createFileRoute('/profile')({
  component: ProfileViewer,
  head: () => ({
    meta: [
      { title: "View Profile — Pan African Women Projects" },
    ],
  }),
});

function ProfileViewer() {
  const [numPages, setNumPages] = useState<number>();

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  // Prevent right-click across the entire viewer
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  }

  return (
    <div 
      onContextMenu={handleContextMenu}
      className="min-h-screen bg-secondary py-32 flex flex-col items-center"
      style={{ userSelect: 'none' }} // Prevent text selection
      onDragStart={(e) => e.preventDefault()} // Prevent drag-to-desktop
    >
      <div className="container-pa max-w-4xl text-center mb-10">
        <div className="text-xs uppercase tracking-[0.25em] text-primary font-bold bg-primary/10 px-4 py-2 rounded-full inline-block mb-4">
          Profile Document
        </div>
        <h1 className="text-4xl md:text-5xl font-display text-primary">Pan African Women Projects</h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          View only mode. Right-click, downloading, and copying are disabled to protect the document.
        </p>
      </div>
      
      <div className="relative shadow-[0_0_50px_-12px_rgba(0,0,0,0.15)] rounded-2xl overflow-hidden bg-white max-w-[100vw] overflow-x-auto border border-border p-4 md:p-8">
        <Document 
          file={profilePdf} 
          onLoadSuccess={onDocumentLoadSuccess}
          className="flex flex-col gap-8"
          loading={<div className="text-primary py-20 px-10 text-center font-medium">Loading document...</div>}
        >
          {Array.from(new Array(numPages || 0), (el, index) => (
            <div key={`page_${index + 1}`} className="shadow-[0_2px_15px_-3px_rgba(0,0,0,0.1)] rounded-lg overflow-hidden border border-border mx-auto">
              <Page 
                pageNumber={index + 1} 
                renderTextLayer={false}
                renderAnnotationLayer={false}
                width={Math.min(typeof window !== 'undefined' ? window.innerWidth - 80 : 800, 900)}
                className="bg-white"
              />
            </div>
          ))}
        </Document>
      </div>
    </div>
  );
}
