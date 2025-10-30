import {
  MapPin,
  Mail,
  Phone,
  Instagram,
  Facebook,
  Twitter,
} from 'lucide-react';

const Footer = () => (
  <footer className="bg-gray-800 text-white  py-8 mt-12">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-green-400">FarmFresh</h3>
          <p className="text-gray-400 text-sm">
            Providing the freshest produce directly from our farm to your table.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-6 w-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-6 w-6" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-6 w-6" /></a>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 text-green-400">Contact Info</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="flex items-center"><MapPin className="h-5 w-5 mr-2" /> 123 Farm Road, Akure, Nigeria</li>
            <li className="flex items-center"><Phone className="h-5 w-5 mr-2" /> +234 8034675858</li>
            <li className="flex items-center"><Mail className="h-5 w-5 mr-2" /> agunbiadedemilade06@gmail.com</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 text-green-400">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">Home</button></li>
            <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">Request Produce</button></li>
            <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-gray-400 hover:text-white transition-colors">Contact</button></li>
          </ul>
        </div>
      </div>
      <div className="mt-8 pt-4 border-t border-gray-700 text-center text-sm text-gray-500">
        &copy;  @ 2024 Demmy development. All right reserved
      </div>
    </div>
  </footer>
);

export default Footer;