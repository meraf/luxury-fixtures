const MAP = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d985.7528698652003!2d38.912950!3d8.785137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNDcnMDYuNSJOIDM4wrA1NCc0Ni42IkU!5e0!3m2!1sen!2set!4v1780319749313!5m2!1sen!2set";

export default function LocationMap() {
  return (
    <div className="relative border border-[#c9a66b]/50 p-2">
      <iframe title="Luxury Fixtures location map" src={MAP} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        className="h-80 w-full border-0 [filter:grayscale(1)_contrast(1.05)_brightness(.95)] sm:h-[22rem]" />
      <div className="mt-2 bg-[#fafaf8] p-5 text-[#141414] sm:absolute sm:left-6 sm:top-6 sm:mt-0 sm:max-w-[15rem] sm:shadow-2xl">
        <p className="f-display text-2xl font-medium leading-tight">Luxury Fixtures</p>
        <p className="mt-1 text-sm font-light text-[#141414]/65">Dukem Condominium, Bishoftu</p>
        <a href="https://www.google.com/maps/search/?api=1&query=8.785137,38.912950" target="_blank" rel="noopener noreferrer" className="btn btn-ink lf-focus mt-4 !px-5 !py-2.5">Get directions</a>
      </div>
    </div>
  );
}
