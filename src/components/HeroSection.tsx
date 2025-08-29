export default function HeroSection() {
  return (
    <div className="w-full h-[600px] flex ">
      <div className="container mx-auto px-6 flex flex-col md:flex-row  justify-between">
        
       
        <div className="md:w-1/2 mb-8 md:mb-0">
          
          <div className="flex items-center mb-6">
            <h1 className="text-3xl font-bold pt-[62px] text-gray-900">VibeStrings</h1>
          </div>

          
          <h2 className="text-[56px] md:text-6xl font-bold pt-[90px] text-gray-900 mb-4">
            Browse top quality<br />
            <span className="text-[#FF6428]">Guitars</span> online
          </h2>

        
          <p className="text-[16px] text-[#666666]">
            Explore 50k+ latest collections of branded guitars<br />
            online with VibeStrings.
          </p>

        </div>

       
         <div 
        className="w-[672px] h-[459px]"
        style={{
          background: 'linear-gradient(to bottom, #FF8C60, #FF5B1C)',
          borderBottomLeftRadius: '360px',
          borderBottomRightRadius: '151px'
        }}
      ></div>

      </div>
    </div>
  );
};