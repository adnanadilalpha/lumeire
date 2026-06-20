import Link from "next/link";

const announcements = [
  "Every formula published with full INCI listings and exact concentrations.",
  "Build your routine — take our 4-step skin quiz.",
  "Free standard delivery on all orders.",
];

export function AnnouncementBar() {
  return (
    <div className="bg-ink text-paper">
      <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-center px-4 py-2 sm:py-0">
        <Link
          href="/shop"
          className="line-clamp-2 text-center text-xs leading-snug text-paper no-underline hover:text-paper/80 hover:no-underline sm:line-clamp-1 sm:truncate md:text-sm"
        >
          {announcements[0]}
        </Link>
      </div>
    </div>
  );
}
