import { useEffect, useState } from 'react';
import { lawyerService } from '../../services/lawyerService';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { AlertCircle, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { cn } from '../../utils/cn';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

interface DocumentViewerProps {
  documentId: string;
  confidence?: number;
  issues?: string[];
}

export function DocumentViewer({ documentId, confidence }: DocumentViewerProps) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);

  useEffect(() => {
    let objectUrl: string | null = null;
    let isMounted = true;

    const fetchDocument = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const blob = await lawyerService.getDocumentStream(documentId);
        if (isMounted) {
          objectUrl = URL.createObjectURL(blob);
          setPdfUrl(objectUrl);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Error loading document:", err);
          setError("No se pudo cargar el documento.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchDocument();

    return () => {
      isMounted = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [documentId]);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
    setPageNumber(1);
    setIsLoading(false);
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[600px] bg-error/10 border border-error/25 rounded-lg">
        <span className="text-error">{error}</span>
      </div>
    );
  }

  const hasInsights = confidence !== undefined;

  return (
    <div className={cn("flex flex-col md:flex-row gap-4 border border-border rounded-lg overflow-hidden bg-background", hasInsights ? "h-[700px]" : "h-[600px]")}>
      <div className={cn("flex-1 overflow-auto p-4 flex flex-col items-center relative", hasInsights && "md:w-2/3")}>
        {isLoading && !pdfUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
            <span className="text-muted animate-pulse">Cargando documento...</span>
          </div>
        )}
        
        {pdfUrl && (
          <>
            <div className="w-full flex justify-end mb-4 pr-4">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-md hover:bg-primary/20 transition-colors"
              >
                <ExternalLink size={16} />
                Abrir PDF completo
              </a>
            </div>
            <Document
              file={pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<div className="p-8 text-muted">Renderizando PDF...</div>}
              className="max-w-full drop-shadow-md"
            >
              <Page 
                pageNumber={pageNumber} 
                renderTextLayer={true}
                renderAnnotationLayer={true}
                className="max-w-full"
                width={hasInsights ? 600 : 800}
              />
            </Document>

            {numPages && numPages > 1 && (
              <div className="flex items-center gap-4 mt-4 bg-surface px-4 py-2 rounded-full shadow-sm">
                <button
                  disabled={pageNumber <= 1}
                  onClick={() => setPageNumber(prev => prev - 1)}
                  className="p-1 rounded-full hover:bg-background disabled:opacity-50"
                >
                  <ChevronLeft size={20} />
                </button>
                <span className="text-sm font-medium">
                  Página {pageNumber} de {numPages}
                </span>
                <button
                  disabled={pageNumber >= numPages}
                  onClick={() => setPageNumber(prev => prev + 1)}
                  className="p-1 rounded-full hover:bg-background disabled:opacity-50"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {hasInsights && (
        <div className="w-full md:w-1/3 bg-surface border-l border-border p-4 overflow-y-auto">
          <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <AlertCircle className="text-primary" size={20} />
            Insights de IA
          </h4>

          {confidence !== undefined && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-foreground">Nivel de Confianza</span>
                <span className="text-sm font-bold">{Math.round(confidence * 100)}%</span>
              </div>
              <div className="h-2 w-full bg-background rounded-full overflow-hidden">
                <div 
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    confidence > 0.8 ? "bg-success" :
                    confidence > 0.5 ? "bg-warning" : "bg-error"
                  )}
                  style={{ width: `${Math.round(confidence * 100)}%` }}
                />
              </div>
              <p className="text-xs text-muted mt-2">
                Probabilidad de que el documento sea válido y cumpla con los requisitos.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
