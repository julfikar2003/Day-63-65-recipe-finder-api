

const About = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-black text-white px-6 py-16 flex items-center justify-center">
      <div className="max-w-5xl w-full bg-zinc-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-gray-700">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left - Image */}
          <div className="md:w-1/2 w-full">
            <img
              src="/book.jpg" // Replace with actual path
              alt="Cookbook Cover"
              className="rounded-2xl shadow-lg object-cover w-full"
            />
          </div>

          {/* Right - Text Content */}
          <div className="md:w-1/2 w-full">
            <h1 className="text-4xl font-bold mb-4 text-pink-500">The Best Cookbook App 🍲</h1>
            <p className="text-gray-300 mb-4 text-lg leading-relaxed">
              Discover, explore, and cook delicious meals with ease. Powered by <span className="text-white font-semibold">TheMealDB API</span>, this app offers a rich experience for food lovers and home cooks.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-400 text-base">
              <li><strong className="text-white">Search meals</strong> by name, category, or ingredients.</li>
              <li><strong className="text-white">Step-by-step recipes</strong> with ingredients, images & instructions.</li>
              <li><strong className="text-white">Lightweight & fast</strong> — made with React & Tailwind CSS.</li>
              <li><strong className="text-white">Learn global cuisine</strong> and surprise your friends & family.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center text-sm text-gray-500">
          Built with ❤️ by <span className="text-white font-semibold">Md Julfikar</span> — inspired by real cookbooks.
        </div>
      </div>
    </section>
  );
};

export default About;
