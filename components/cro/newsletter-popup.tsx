"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUiStore } from "@/lib/store";
import { useHydrated, usePersistHydrated } from "@/lib/use-hydrated";

const NEWSLETTER_DELAY_MS = 4000;

export function NewsletterPopup() {
  const hydrated = useHydrated();
  const storeHydrated = usePersistHydrated(useUiStore);
  const dismissed = useUiStore((s) => s.newsletterDismissed);
  const dismiss = useUiStore((s) => s.dismissNewsletter);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const ready = hydrated && storeHydrated;

  useEffect(() => {
    if (!ready || dismissed) return;
    const timer = setTimeout(() => setOpen(true), NEWSLETTER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [ready, dismissed]);

  const handleClose = () => {
    setOpen(false);
    dismiss();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(handleClose, 1500);
  };

  if (!ready) return null;

  return (
    <Dialog
      open={open && !dismissed}
      onOpenChange={(v) => {
        if (!v) handleClose();
      }}
    >
      <DialogContent className="max-w-md gap-0 overflow-hidden p-0 sm:max-w-lg">
        <div className="grid sm:grid-cols-2">
          <div className="relative hidden min-h-[280px] bg-moss sm:block">
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <p className="font-display text-2xl text-paper">
                Ingredient transparency, delivered.
              </p>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <DialogHeader>
              <DialogTitle>Enjoy 10% off your first order</DialogTitle>
              <DialogDescription>
                Sign up for formula updates and ingredient education. Use code{" "}
                <span className="font-mono text-ink">WELCOME10</span> at checkout.
              </DialogDescription>
            </DialogHeader>
            {submitted ? (
              <p className="mt-6 text-sm text-moss">
                You&apos;re in. Check your inbox for your code.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <Input
                  type="email"
                  placeholder="Email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-full"
                />
                <Button type="submit" className="w-full">
                  Sign me up
                </Button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full rounded-sm text-xs uppercase tracking-wider text-muted-foreground hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss focus-visible:ring-offset-2"
                >
                  No, thanks
                </button>
              </form>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
