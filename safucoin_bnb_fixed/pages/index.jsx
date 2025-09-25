export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="$SAFU logo" className="w-12 h-12 rounded-full shadow-lg" />
          <div>
            <h1 className="text-xl font-extrabold text-yellow-400">Safucoin_bnb</h1>
            <p className="text-sm text-gray-300">The SAFU choice for Binance Smart Chain</p>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <a href="#roadmap" className="text-sm hover:underline">Roadmap</a>
          <a href="#merch" className="text-sm hover:underline">Merch</a>
          <a href="#contract" className="text-sm hover:underline">Contract</a>
          <a href="https://pancakeswap.finance" target="_blank" className="ml-4 inline-block bg-yellow-400 text-black px-4 py-2 rounded-2xl font-semibold">
            Buy $SAFU
          </a>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-4xl font-bold text-yellow-400 mb-4">$SAFU</h2>
        <p className="max-w-2xl mb-6">
          Safucoin_bnb ($SAFU) is your safe and secure coin on Binance Smart Chain. Join our community and be part of the future of DeFi.
        </p>
        <div className="flex gap-6">
          <a href="https://x.com/Safucoin_bnb" target="_blank" className="bg-blue-600 px-4 py-2 rounded-xl">X (Twitter)</a>
          <a href="https://t.me/safucoin_bnb" target="_blank" className="bg-blue-600 px-4 py-2 rounded-xl">Telegram</a>
        </div>
      </main>

      <section id="gallery" className="py-16 bg-blue-800 bg-opacity-40">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-yellow-400 mb-8 text-center">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <img src="/gallery1.jpg" alt="SAFU post 1" className="rounded-xl shadow-lg" />
            <img src="/gallery2.jpg" alt="SAFU post 2" className="rounded-xl shadow-lg" />
            <img src="/gallery3.jpg" alt="SAFU post 3" className="rounded-xl shadow-lg" />
          </div>
        </div>
      </section>

      <footer className="p-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Safucoin_bnb. All rights reserved.
      </footer>
    </div>
  );
}
