{/* Footer */}
import Link from 'next/link';
import Image from 'next/image';
import logo from '../../../assets/images/logo.png'

export default function Footer() {
  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/components/AboutUs' },
        { name: 'Products', path: '/products' },
        { name: 'Contact', path: '/components/Contacts' },
      ],
    },
    {
      title: 'Customer Service',
      links: [
        { name: 'FAQs', path: '/FAQs' },
        { name: 'Shipping Policy', path: '/components/Shipping' },
        { name: 'Return Policy', path: '/components/ReturnPolicy' },
        { name: 'Privacy Policy', path: '/components/privacypolicy' },
      ],
    },
    {
      title: 'Contact Us',
      links: [
        { name: 'help@mkshoppingzone.com', path: 'mailto:help@mkshoppingzone.com' },
        { name: '+91 9876543210', path: 'tel:+919876543210' },
      ],
    },
  ];

  return (
    <footer className="mt-12 bg-gradient-to-b from-blue-900 to-blue-800 text-white py-12 px-4 md:px-8">
      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          {/*<h3 className="text-xl font-bold mb-4 flex items-center">
            <span className="bg-white text-blue-600 px-2 py-1 rounded-md mr-2">Mrigks</span>
          </h3> */}
          <Link href="/" className="flex-shrink-0 flex items-center">
                      <Image 
                          src={logo}
                          alt="mrigks"
                          width={160}
                          height={100}
                          className="h-[100px] w-auto object-contain"
                          priority
                        />
                    </Link>
          
          <p className="text-sm text-blue-200">
            India's fastest growing e-commerce platform with millions of happy customers.
          </p>
        </div>

        {/* Footer Sections */}
        {footerSections.map((section, index) => (
          <div key={index}>
            <h3 className="text-lg font-bold mb-4">{section.title}</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {section.links.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.path}
                    className="hover:text-white cursor-pointer"
                    target={link.path.startsWith('http') ? '_blank' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-blue-700 mt-8 pt-8 text-center text-sm text-blue-300">
        © 2025 mrigks. All Rights Reserved.
      </div>
    </footer>
  );
}
