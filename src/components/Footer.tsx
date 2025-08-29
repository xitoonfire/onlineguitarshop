import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer(){
    return(
        <footer className="bg-[#EEEEEE] w-full min-h-[380px] p-12">
      <div className="max-w-7xl mx-auto">
      
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
      
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">VibeStrings</h3>
            <p className="text-gray-600">Enquiry@VibeStrings.com</p>
            <p className="text-gray-600">San Francisco</p>
          </div>

        
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">PAGES</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-[#FF6428]">Store</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#FF6428]">Terms</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#FF6428]">Privacy Policy</a></li>
            </ul>
          </div>

         
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">PRODUCT</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-[#FF6428]">Collections</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#FF6428]">Support</a></li>
            </ul>
          </div>

         
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">FOLLOW US</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 hover:text-[#FF6428]">
               
                <FaFacebook />
              </a>
              <a href="#" className="text-gray-600 hover:text-[#FF6428]">
                <FaInstagram />
              </a>
              <a href="#" className="text-gray-600 hover:text-[#FF6428]">
                <FaTwitter />
              </a>
            </div>
          </div>

        </div>

       
        <div className=" pt-8">
          <p className="text-center text-gray-600">
            © 2022 CopyrightVibeStrings
          </p>
        </div>

      </div>
    </footer>
    )
}