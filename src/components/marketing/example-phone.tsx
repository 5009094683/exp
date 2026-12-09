import Link from "next/link";

export function ExamplePhone({ number }: { number: string }) {
  return (
    <span>
      <span data-nosnippet="">Example number: {number}.</span>{" "}
      <Link
        href="/contact#contact-form"
        className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg"
      >
        Use the contact form
      </Link>
      .
    </span>
  );
}
