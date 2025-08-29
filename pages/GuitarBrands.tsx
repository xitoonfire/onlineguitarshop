import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useNavigate } from "react-router-dom";

interface Brand {
  id: string;
  name: string;
  origin: string;
  image: string;
  categories: string[];
}

interface BrandsData {
  findAllBrands: Brand[]; 
}

const getbrands = gql`
  query GetBrands {
    findAllBrands { 
      id
      name
      origin
      image
      categories
    }
  }
`;

export default function GuitarBrands() {
  const { loading, error, data } = useQuery<BrandsData>(getbrands);
  const navigate = useNavigate();

  if (loading) return <p>Loading brands...</p>;
  if (error) return <p>Error loading brands: {error.message}</p>;

  return (
    <>
    <p className="text-center text-[44px] font-bold">Featuring the <span className="text-[#FF6428]">Best Brands</span></p>
      <p className="text-center text-[16px] text-[#666666]">Select your preferred brand and explore our exquisite collection.</p>
    <div className="pt-6 pl-50 pr-50 mb-50 grid grid-cols-2 md:grid-cols-5 gap-4">
      
      {data?.findAllBrands.map((brand) => ( 
        <div
          key={brand.id}
          className="cursor-pointer  p-4 rounded"
          onClick={() => navigate(`/models/${brand.id}`)}
        >
          {brand.image && (
            <img 
              src={brand.image} 
              alt={brand.name} 
              className="w-full h-24 object-contain mb-2" 
            />
          )}
          
        </div>
      ))}
    </div></>
    
  );
};