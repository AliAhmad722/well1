// app/page.tsx
export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-950 text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl">
          Build Modern Websites with{" "}
          <span className="text-blue-600">Next.js 15</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
          Super-fast, SEO friendly, and scalable frontend framework.  
          Get started today and launch your ideas with style.
        </p>
        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition">
            Get Started
          </button>
          <button className="px-6 py-3 border border-gray-300 dark:border-gray-600 font-medium rounded-lg shadow hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          {
            title: "⚡ Super Fast",
            desc: "Powered by React Server Components & TurboPack for blazing performance.",
          },
          {
            title: "🎨 Beautiful UI",
            desc: "Easily style with TailwindCSS for production-ready design.",
          },
          {
            title: "🚀 Scalable",
            desc: "Deploy anywhere and scale your app to millions of users.",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} My Modern Website. Built with Next.js 15.
        </p>
      </footer>
    </main>
  )
}
