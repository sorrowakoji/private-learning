import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">E</span>
              </div>
              <span className="font-bold text-lg">EduLearn</span>
            </div>
            <p className="text-foreground/70 text-sm">
              Empowering learners worldwide with quality education.
            </p>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Courses</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/courses" className="text-foreground/70 hover:text-foreground transition">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/courses?category=Web%20Development" className="text-foreground/70 hover:text-foreground transition">
                  Web Development
                </Link>
              </li>
              <li>
                <Link href="/courses?category=Data%20Science" className="text-foreground/70 hover:text-foreground transition">
                  Data Science
                </Link>
              </li>
              <li>
                <Link href="/courses?category=Design" className="text-foreground/70 hover:text-foreground transition">
                  Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-foreground/70 hover:text-foreground transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-foreground/70 hover:text-foreground transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-foreground/70 hover:text-foreground transition">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/forum" className="text-foreground/70 hover:text-foreground transition">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-foreground/70 hover:text-foreground transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-foreground transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-foreground/70 hover:text-foreground transition">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-foreground/70">
            <p>&copy; 2024 EduLearn. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-foreground transition">
                Twitter
              </Link>
              <Link href="#" className="hover:text-foreground transition">
                LinkedIn
              </Link>
              <Link href="#" className="hover:text-foreground transition">
                Facebook
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
