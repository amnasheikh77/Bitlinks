import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-purple-200">
      <section className="grid grid-cols-2 h-[60vh]">
        <div className="flex flex-col gap-4 items-center justify-center">
          <p className="text-3xl font-bold">
            The best URL shortener in the Market
          </p>
          <p className="px-20 text-center">
            We are the most straightforaward URL shortener in the world. Most of the URL shorteners will track you and ask you to give your details for login. We understand your needs and hence we created this <strong>URL shortener</strong>.
          </p>

          <div className="flex gap-3 justify-start">
            <Link href="/shorten"><button className="bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white">Try Now</button></Link>
            <Link href="/github"><button className="bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold text-white">Github</button></Link>
          </div>
        </div>
        <div className="flex justify-start relative p-3">
          <Image className="mix-blend-darken" height="40" width="500" alt="vector-image" src={"/vector_image.webp"} ></Image>
        </div>
      </section>
    </main>
  );
}
