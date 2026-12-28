"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";

type Props = { image: StaticImageData; name: string; kind?: string; note?: string; small?: boolean };

export function Certificate({ image, name, kind = "certificate", note, small }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        data-picture
        aria-haspopup="dialog"
        aria-label={`Enlarge the ${name} ${kind}`}
        onClick={() => dialog.current?.showModal()}
        className={`group block cursor-zoom-in overflow-clip rounded-md border-2 border-paper/30 transition-colors hover:border-orange focus-visible:outline-paper ${
          small ? "w-28 shrink-0 sm:w-36 xl:w-44" : "w-full max-w-[22rem]"
        }`}
      >
        <Image
          src={image}
          alt=""
          sizes={small ? "176px" : "352px"}
          className={`w-full transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
            small ? "aspect-[3/2] object-cover" : "h-auto"
          }`}
        />
      </button>

      <dialog
        ref={dialog}
        aria-label={`${name} ${kind}`}
        // a click on the dialog itself, not its contents, is a click on the backdrop
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-none max-w-none bg-transparent backdrop:bg-ink/85"
      >
        <div className="flex max-w-[92vw] flex-col items-end gap-3">
          <div className="flex w-full items-center justify-between gap-4">
            <p className="w-0 grow font-medium text-paper">{note}</p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="min-h-11 rounded-md bg-paper px-4 font-medium text-ink hover:bg-orange focus-visible:outline-orange"
            >
              Close
            </button>
          </div>
          <Image
            src={image}
            alt={`${name} ${kind}`}
            sizes="92vw"
            className="h-auto max-h-[calc(100dvh-7rem)] w-auto max-w-[92vw] rounded-md"
          />
        </div>
      </dialog>
    </>
  );
}
