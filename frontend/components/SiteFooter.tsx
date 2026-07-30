import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="mx-auto mt-24 max-w-[1110px] border-t border-zinc-200 px-6 py-14 sm:px-8">
      <Image
        src="/dicoding-logo-crop.png"
        alt="Dicoding"
        width={165}
        height={50}
      />

      <address className="mt-5 max-w-sm not-italic text-[16px] leading-6 text-zinc-500">
        Dicoding Space
        <br />
        Jl. Batik Kumeli No.50, Sukaluyu,
        <br />
        Kec. Cibeunying Kaler, Kota Bandung Jawa
        <br />
        Barat 40123
      </address>
    </footer>
  );
}