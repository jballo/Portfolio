import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="font-serif text-4xl leading-[1.05] lg:text-[44px]">
        Page not found
      </h1>
      <p className="text-muted-foreground">
        There is no page at this address.
      </p>
      <Link href="/" className="underline underline-offset-4">
        Back to Home →
      </Link>
    </div>
  );
}
