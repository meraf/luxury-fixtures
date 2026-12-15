import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] items-center bg-[#0a0a0a] px-6 pb-20 pt-40 text-[#f6efe3] sm:px-12">
      <div className="mx-auto w-full max-w-[90rem]">
        <h1 className="f-display text-6xl font-light leading-[1.02] sm:text-8xl">This room is <span className="gold-text italic">dark.</span></h1>
        <p className="mt-6 max-w-md text-base font-light leading-8 text-[#f6efe3]/70">We couldn’t find the page you’re looking for. Head back and we’ll switch the lights on.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="btn btn-gold lf-focus">Back to home</Link>
          <Link href="/catalog" className="btn btn-line lf-focus">Browse the catalog</Link>
        </div>
      </div>
    </section>
  );
}
