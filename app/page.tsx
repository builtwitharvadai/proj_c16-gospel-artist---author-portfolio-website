export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gospel-50 to-warmGold-50 p-8">
      <div className="max-w-4xl text-center">
        <h1 className="mb-6 text-balance font-serif text-5xl font-bold text-gospel-900 md:text-6xl lg:text-7xl">
          Welcome to My Gospel Journey
        </h1>
        <p className="mb-8 text-balance text-lg text-gray-700 md:text-xl lg:text-2xl">
          Sharing the message of hope and faith through music and the written
          word. Join me as we explore the transformative power of gospel and
          inspire hearts around the world.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            href="#music"
            className="focus-visible-ring rounded-lg bg-gospel-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-gospel-700"
          >
            Explore Music
          </a>
          <a
            href="#books"
            className="focus-visible-ring rounded-lg border-2 border-gospel-600 bg-white px-8 py-3 font-semibold text-gospel-600 transition-colors hover:bg-gospel-50"
          >
            Discover Books
          </a>
        </div>
        <p className="mt-12 text-sm text-gray-600">
          &ldquo;Let everything that has breath praise the Lord&rdquo; - Psalm
          150:6
        </p>
      </div>
    </main>
  );
}
