import phone1 from "../assets/phone1.png"
import phone2 from "../assets/phone2.png"
import googleplay from "../assets/googleplay.png"
import appstore from "../assets/appstore.png"


export default function DownloadApp(){
  return (
    <section className="py-20 bg-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          
          <div className="space-y-8">
            <h1 className="text-[48px] font-semi-bold text-gray-900 leading-tight">
              Browse and buy your <span className="text-[#FF6428]">favorite guitars</span> with VibeStrings.
            </h1>

           
            <div className="flex flex-col sm:flex-row gap-4">
            
              <button className="w-[192px]" >
                <img src={googleplay} alt="googleplay"  />
              </button>

            
              <button className="w-[192px]">
                <img src={appstore} alt="appstore" />
              </button>
            </div>
          </div>

         
          <div className="relative flex items-end space-x-6">
            <div 
        className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-20"
        style={{
          width: '568px',
          height: '354px',
          background: '#FF6428',
          borderRadius: '50%',
          opacity: 1
        }}
      ></div>
             <div className="relative  z-20 transform -translate-y-8">
    <img 
      src={phone1}
      alt="phone1" 
      className="w-[213px] h-[461px] rounded-[25px]  "
    />
  </div>
  
 
  <div className="relative z-10 transform translate-y-8 ">
    <img 
      src={phone2}
      alt="App Screen 2" 
      className="w-[213px] h-[461px] rounded-[25px]"
    />
  </div>
          </div>

        </div>
      </div>
    </section>
  );
};