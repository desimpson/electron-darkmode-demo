import Image from "next/image";
import Link from "next/link";

const Home = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
    <main className="text-center">
      <h1 className="mb-4 text-xl font-medium">Electron Dark Mode Demo</h1>
      <p className="mb-4 text-zinc-600">
        Edit → Settings to change theme (System / Light / Dark).
      </p>
      <Link href="/settings" className="text-sm text-zinc-500 underline">
        Settings
      </Link>
    </main>
    <div className="flex flex-col items-center gap-2">
      <Image src="/demo-image.svg" alt="Colorful demo" width={100} height={100} />
      <p className="text-xs text-zinc-500">
        In dark mode, this image is re-inverted so it looks correct.
      </p>
    </div>
  </div>
);

export default Home;
