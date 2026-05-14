import Link from "next/link";

const socials = [
  {
    href: "https://github.com/saurav256",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    href: "https://www.instagram.com",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    href: "https://www.linkedin.com/in/saurav-kumar-7b15b7243/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    href: "https://twitter.com",
    icon: <span className="text-sm font-bold">𝕏</span>,
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 px-6 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-1 mb-4">
            <span className="text-2xl font-bold" style={{ color: "#4285F4" }}>T</span>
            <span className="text-2xl font-bold" style={{ color: "#EA4335" }}>h</span>
            <span className="text-2xl font-bold" style={{ color: "#FBBC05" }}>e</span>
            <span className="text-2xl font-bold" style={{ color: "#34A853" }}>S</span>
            <span className="text-2xl font-bold text-gray-800">oftware</span>
            <span className="text-2xl font-bold text-gray-800 ml-1">Studio</span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Freelance studio offering design, development, and writing services that help your brand grow.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2 text-sm">
            {["Home", "Services", "Portfolio", "Contact"].map((link) => (
              <li key={link}>
                <Link href={link === "Home" ? "/" : `/${link.toLowerCase()}`} className="text-gray-500 hover:text-blue-600 transition-colors duration-200">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-3">
            {socials.map((social, i) => (
              <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-gray-200 hover:shadow-md flex items-center justify-center transition-all duration-200 text-gray-500 hover:text-blue-600">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <p>© 2025 TheSoftwareStudio. All rights reserved.</p>
        {/* <p>Built with ❤️ using Next.js & Tailwind CSS</p> */}
      </div>
    </footer>
  );
}
