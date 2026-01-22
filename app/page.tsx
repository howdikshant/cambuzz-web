export default function Home() {
  // Dummy posts data - simulating campus feed
  const posts = [
    {
      id: 1,
      type: 'notice',
      author: 'Admin Office',
      time: '2h ago',
      title: 'Mid-Semester Exam Schedule Released',
      content: 'The mid-semester examination schedule for all departments has been published. Please check your student portal for detailed timings and venue information.',
      category: 'Academic',
      color: 'from-[#1e3a8a] to-[#1e40af]',
      icon: '📋'
    },
    {
      id: 2,
      type: 'event',
      author: 'Tech Club',
      time: '5h ago',
      title: 'Hackathon 2024 - Registration Open',
      content: 'Join us for the annual campus hackathon! 48 hours of coding, innovation, and prizes. Register now - limited slots available.',
      category: 'Events',
      color: 'from-[#38bdf8] to-[#0ea5e9]',
      icon: '💻'
    },
    {
      id: 3,
      type: 'placement',
      author: 'Placement Cell',
      time: '1d ago',
      title: 'Google Internship Opportunities',
      content: 'Google is hiring summer interns for 2024. Applications open for CS, ECE, and IT students. Apply before the deadline!',
      category: 'Placements',
      color: 'from-[#ec4899] to-[#db2777]',
      icon: '💼'
    },
    {
      id: 4,
      type: 'club',
      author: 'Drama Society',
      time: '2d ago',
      title: 'Auditions for Annual Play',
      content: 'Calling all actors! Drama Society is holding auditions for our annual production. No experience needed - just passion!',
      category: 'Clubs',
      color: 'from-[#fbbf24] to-[#f59e0b]',
      icon: '🎭'
    },
    {
      id: 5,
      type: 'notice',
      author: 'Library',
      time: '3d ago',
      title: 'Extended Library Hours',
      content: 'Library will remain open until 11 PM during exam season. Study spaces and group discussion rooms available.',
      category: 'Resources',
      color: 'from-[#1e3a8a] to-[#1e40af]',
      icon: '📚'
    },
    {
      id: 6,
      type: 'event',
      author: 'Sports Committee',
      time: '4d ago',
      title: 'Inter-College Cricket Tournament',
      content: 'Support our cricket team in the inter-college tournament this weekend! Cheer them on at the main ground.',
      category: 'Sports',
      color: 'from-[#38bdf8] to-[#0ea5e9]',
      icon: '🏏'
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-gray-800 bg-[#0a0a0a]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-bold">
                Cam<span className="text-[#fbbf24]">Buzz</span>
              </h1>
            </div>

            {/* Navigation Links */}
            <div className="hidden items-center gap-8 md:flex">
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                Explore
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                About
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-4">
              <button className="rounded-lg border border-gray-700 bg-transparent px-4 py-2 text-sm font-medium text-gray-300 transition-all hover:border-gray-600 hover:bg-gray-800/50">
                Log In
              </button>
              <button className="rounded-lg bg-gradient-to-r from-[#ec4899] to-[#db2777] px-4 py-2 text-sm font-semibold text-white transition-all hover:from-[#db2777] hover:to-[#be185d] hover:shadow-lg hover:shadow-pink-500/20">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Compact */}
      <section className="relative overflow-hidden border-b border-gray-800 bg-gradient-to-br from-[#1e3a8a]/20 via-[#0a0a0a] to-[#1e3a8a]/20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-[#38bdf8] opacity-10 blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#ec4899] opacity-10 blur-3xl"></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Everything about your campus.
              <br />
              <span className="bg-gradient-to-r from-[#38bdf8] to-[#ec4899] bg-clip-text text-transparent">
                One platform.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl">
              Your centralized hub for events, notices, clubs, placements, and resources.
              <br />
              No more scattered WhatsApp groups or lost PDFs.
            </p>
          </div>
        </div>
      </section>

      {/* Main Feed Section */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h3 className="text-2xl font-bold text-white">Campus Feed</h3>
          <div className="flex gap-2">
            <button className="rounded-lg border border-gray-700 bg-gray-900/50 px-4 py-2 text-sm text-gray-300 transition-all hover:border-gray-600 hover:bg-gray-800">
              All
            </button>
            <button className="rounded-lg border border-gray-800 bg-transparent px-4 py-2 text-sm text-gray-500 transition-all hover:border-gray-700 hover:text-gray-300">
              Notices
            </button>
            <button className="rounded-lg border border-gray-800 bg-transparent px-4 py-2 text-sm text-gray-500 transition-all hover:border-gray-700 hover:text-gray-300">
              Events
            </button>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-6 backdrop-blur-sm transition-all hover:border-gray-700 hover:shadow-xl hover:shadow-[#1e3a8a]/10"
            >
              {/* Post Header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${post.color} text-2xl shadow-lg`}>
                    {post.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-white">{post.author}</h4>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-sm text-gray-400">{post.time}</span>
                    </div>
                    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium bg-gradient-to-r ${post.color} text-white`}>
                      {post.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div className="mb-4">
                <h3 className="mb-2 text-xl font-bold text-white">{post.title}</h3>
                <p className="text-gray-300 leading-relaxed">{post.content}</p>
              </div>

              {/* Post Actions */}
              <div className="flex items-center gap-6 border-t border-gray-800 pt-4">
                <button className="flex items-center gap-2 text-gray-400 transition-colors hover:text-[#ec4899]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span className="text-sm">24</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 transition-colors hover:text-[#38bdf8]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span className="text-sm">8</span>
                </button>
                <button className="flex items-center gap-2 text-gray-400 transition-colors hover:text-[#fbbf24]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span className="text-sm">Share</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="mt-12 text-center">
          <button className="rounded-lg border border-gray-700 bg-gray-900/50 px-8 py-3 font-medium text-gray-300 transition-all hover:border-gray-600 hover:bg-gray-800 hover:text-white">
            Load More Posts
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 border-t border-gray-800 bg-[#0a0a0a] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Brand Section */}
            <div>
              <h3 className="text-2xl font-bold text-white">
                Cam<span className="text-[#fbbf24]">Buzz</span>
              </h3>
              <p className="mt-4 text-gray-400">
                Everything about your campus. One platform.
              </p>
            </div>

            {/* Links Section */}
            <div>
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href="#" className="text-gray-400 transition-colors hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 transition-colors hover:text-white">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 transition-colors hover:text-white">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 transition-colors hover:text-white">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Section */}
            <div>
              <h4 className="text-lg font-semibold text-white">Get in Touch</h4>
              <p className="mt-4 text-gray-400">
                Have questions or feedback? We'd love to hear from you.
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © {new Date().getFullYear()} CamBuzz. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
