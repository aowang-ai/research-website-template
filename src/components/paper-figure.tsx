import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, X, ZoomIn } from "lucide-react";
import type { Publication } from "@/data/publication";

export function PaperFigure({ figure }: { figure: NonNullable<Publication["figure"]> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { src, alt, width, height, source } = figure;
  return (
    <>
      <button
        className="figure-preview"
        aria-haspopup="dialog"
        aria-label={"Enlarge figure: " + alt}
        onClick={() => dialog.current?.showModal()}
        type="button"
      >
        <Image src={src} alt={alt} width={width} height={height} />
        <ZoomIn size={20} aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className="figure-dialog"
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="figure-panel">
          <div className="figure-toolbar">
            <a href={source} target="_blank" rel="noreferrer">
              Source paper <ArrowUpRight size={15} />
            </a>
            <a href={src} target="_blank" rel="noreferrer">
              Full size <ArrowUpRight size={15} />
            </a>
            <button type="button" aria-label="Close figure" onClick={() => dialog.current?.close()}>
              <X size={20} />
            </button>
          </div>
          <figure>
            <Image src={src} alt={alt} width={width} height={height} />
            <figcaption>{alt}</figcaption>
          </figure>
        </div>
      </dialog>
    </>
  );
}
