"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/types";

interface ProductVideoModalProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductVideoModal({
  product,
  open,
  onOpenChange,
}: ProductVideoModalProps) {
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleOpenChange = useCallback(
    (next: boolean) => {
      if (!next) {
        setMuted(true);
        setVideoFailed(false);
        videoRef.current?.pause();
      }
      onOpenChange(next);
    },
    [onOpenChange]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !open || videoFailed) return;
    void video.play().catch(() => {});
    return () => {
      video.pause();
    };
  }, [open, videoFailed]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        variant="cinema"
        className="border-0 bg-ink p-0"
        aria-describedby="film-description"
      >
        <DialogTitle className="sr-only">
          {product.name} — formula film
        </DialogTitle>
        <DialogDescription id="film-description" className="sr-only">
          Cinematic film for {product.name}
        </DialogDescription>

        <div className="relative w-full overflow-hidden bg-ink sm:rounded-2xl">
          {/* 16:9 container — object-contain keeps full frame visible */}
          <div className="relative aspect-video w-full max-h-[min(80dvh,900px)]">
            {!videoFailed ? (
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-contain"
                poster={product.image}
                muted={muted}
                autoPlay
                playsInline
                loop
                preload="metadata"
                onError={() => setVideoFailed(true)}
              >
                <source src="/4763603-hd_1920_1080_25fps.mp4" type="video/mp4" />
              </video>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <p className="text-sm text-paper/70">
                  Film unavailable — try again later.
                </p>
              </div>
            )}
          </div>

          {!videoFailed && (
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="absolute bottom-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 bg-ink/80 text-paper backdrop-blur-sm transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper sm:bottom-4 sm:right-4"
              aria-label={muted ? "Unmute film" : "Mute film"}
            >
              {muted ? (
                <VolumeX className="h-4 w-4" aria-hidden />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden />
              )}
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface WatchFilmButtonProps {
  product: Product;
  className?: string;
  variant?: "default" | "ghost-light";
}

export function WatchFilmButton({
  product,
  className,
  variant = "default",
}: WatchFilmButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant={variant === "ghost-light" ? "outline" : "secondary"}
        size="lg"
        className={className}
        onClick={() => setOpen(true)}
      >
        Watch the film
      </Button>
      <ProductVideoModal
        product={product}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
