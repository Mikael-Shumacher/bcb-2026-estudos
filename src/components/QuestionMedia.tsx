import React, { useEffect, useId, useRef, useState } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';

interface ImageZoomDialogProps {
  src: string | null;
  alt: string;
  onClose: () => void;
}

const ImageZoomDialog: React.FC<ImageZoomDialogProps> = ({ src, alt, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (src) {
      setZoom(1);
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [src]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg || 'closedBy' in HTMLDialogElement.prototype) return;
    const onClick = (event: MouseEvent) => {
      if (event.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      const inside =
        r.top <= event.clientY &&
        event.clientY <= r.top + r.height &&
        r.left <= event.clientX &&
        event.clientX <= r.left + r.width;
      if (!inside) dlg.close();
    };
    dlg.addEventListener('click', onClick);
    return () => dlg.removeEventListener('click', onClick);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby={titleId}
      onClose={onClose}
      style={{ maxWidth: 'min(96vw, 960px)', width: '100%' }}
    >
      <div className="dialog-head">
        <h2 id={titleId} className="tabular" style={{ margin: 0, fontSize: '1rem' }}>
          Visualização da Figura ({Math.round(zoom * 100)}%)
        </h2>
        <div className="btn-row">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setZoom(1)}
            aria-label="Zoom 100%"
          >
            <ZoomOut size={14} /> 100%
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setZoom(1.5)}
            aria-label="Zoom 150%"
          >
            150%
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setZoom(2)}
            aria-label="Zoom 200%"
          >
            <ZoomIn size={14} /> 200%
          </button>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            autoFocus
            onClick={onClose}
            aria-label="Fechar figura"
          >
            <X size={15} /> Fechar
          </button>
        </div>
      </div>
      <div
        className="dialog-body"
        style={{
          overflow: 'auto',
          maxHeight: '78dvh',
          background: '#ffffff',
          color: '#0f172a',
          borderRadius: 12,
          padding: 12,
          display: 'grid',
          placeItems: 'center',
        }}
      >
        {src && (
          <img
            src={src}
            alt={alt}
            decoding="async"
            style={{
              maxWidth: zoom === 1 ? '100%' : 'none',
              width: zoom === 1 ? 'auto' : `${zoom * 100}%`,
              maxHeight: zoom === 1 ? '72dvh' : 'none',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        )}
      </div>
    </dialog>
  );
};

interface QuestionImagesBlockProps {
  images?: string[];
  label: string;
  lazy?: boolean;
}

export const QuestionImagesBlock: React.FC<QuestionImagesBlockProps> = ({ images, label, lazy = false }) => {
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFailedUrls({});
  }, [images]);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div style={{ display: 'grid', gap: 10, margin: '8px 0 12px' }}>
        {images.map((url, idx) => (
          <figure
            key={`${url}-${idx}`}
            style={{
              margin: 0,
              padding: 10,
              borderRadius: 12,
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid var(--border)',
              display: 'grid',
              gap: 8,
            }}
          >
            {failedUrls[url] ? (
              <div role="status" style={{ fontSize: '0.82rem', color: '#991b1b', textAlign: 'center', padding: '14px 8px', overflowWrap: 'anywhere' }}>
                Imagem indisponível offline ou bloqueada no momento. Conecte-se à internet para recarregar{' '}
                <strong>{label}</strong>.
              </div>
            ) : (
              <img
                src={url}
                alt={`Figura ${idx + 1} da questão ${label}`}
                loading={lazy ? 'lazy' : undefined}
                decoding="async"
                style={{
                  maxWidth: '100%',
                  // Reserva mínima: sem dimensão intrínseca (PNG remoto),
                  // a figura nascia com altura 0 e empurrava as
                  // alternativas ao carregar (layout shift).
                  minHeight: 120,
                  maxHeight: 380,
                  margin: '0 auto',
                  objectFit: 'contain',
                  display: 'block',
                  borderRadius: 6,
                  cursor: 'zoom-in',
                }}
                onClick={() => setZoomSrc(url)}
                onError={() => setFailedUrls((prev) => ({ ...prev, [url]: true }))}
              />
            )}
            <figcaption
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.74rem',
                color: '#475569',
                flexWrap: 'wrap',
              }}
            >
              <span className="tabular" style={{ overflowWrap: 'anywhere' }}>
                Figura {idx + 1} de {images.length} • {label}
              </span>
              {!failedUrls[url] && (
                <button
                  type="button"
                  className="btn btn-sm"
                  style={{ background: '#f1f5f9', color: '#0f172a', border: '1px solid #cbd5e1' }}
                  onClick={() => setZoomSrc(url)}
                >
                  <Maximize2 size={12} /> Ampliar
                </button>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      <ImageZoomDialog
        src={zoomSrc}
        alt={`Figura ampliada da questão ${label}`}
        onClose={() => setZoomSrc(null)}
      />
    </>
  );
};

interface QuestionOptionMediaProps {
  src: string;
  alt: string;
  lazy?: boolean;
}

export const QuestionOptionMedia: React.FC<QuestionOptionMediaProps> = ({ src, alt, lazy = false }) => {
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    setZoomSrc(null);
  }, [src]);

  return (
    <>
      <div
        style={{
          marginTop: 6,
          padding: 8,
          borderRadius: 8,
          background: '#ffffff',
          color: '#0f172a',
          border: '1px solid #cbd5e1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        {failed ? (
          <span role="status" style={{ fontSize: '0.75rem', color: '#991b1b' }}>
            Figura da alternativa indisponível offline.
          </span>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={lazy ? 'lazy' : undefined}
            decoding="async"
            style={{ maxHeight: 150, maxWidth: 'calc(100% - 44px)', objectFit: 'contain', display: 'block' }}
            onError={() => setFailed(true)}
          />
        )}
        {!failed && (
          <button
            type="button"
            className="btn btn-sm"
            aria-label={`Ampliar ${alt}`}
            title="Ampliar figura"
            style={{ background: '#f1f5f9', color: '#0f172a', border: '1px solid #cbd5e1' }}
            onClick={(e) => {
              e.stopPropagation();
              setZoomSrc(src);
            }}
          >
            <Maximize2 size={12} />
          </button>
        )}
      </div>
      <ImageZoomDialog src={zoomSrc} alt={alt} onClose={() => setZoomSrc(null)} />
    </>
  );
};
