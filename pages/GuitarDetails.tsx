import { useState } from "react";
import { gql } from "@apollo/client"; 
import { useQuery } from "@apollo/client/react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

interface Spec {
  bodyWood: string;
  neckWood: string;
  fingerboardWood: string;
  pickups: string;
  tuners: string;
  scaleLength: string;
  bridge: string;
}

interface Musician {
  name: string;
  musicianImage: string;
  bands: string[];
}

interface Model {
  id: string;
  name: string;
  type: string;
  image: string;
  description: string;
  price: number;
  specs: Spec; 
  musicians: Musician[];
}

interface ModelData {
  findUniqueModel: Model;
}

const getmodeldetails = gql`
  query GetModelDetails($brandId: ID!, $modelId: ID!) {
    findUniqueModel(brandId: $brandId, modelId: $modelId) {
      id
      name
      type
      image
      description
      price
      specs {
        bodyWood
        neckWood
        fingerboardWood
        pickups
        tuners
        scaleLength
        bridge
      }
      musicians {
        name
        musicianImage
        bands
      }
    }
  }
`;

export default function GuitarDetails() {
  const { brandId, modelId } = useParams<{ brandId: string; modelId: string }>();
  const navigate = useNavigate();

  const { loading, error, data } = useQuery<ModelData>(getmodeldetails, {
    variables: { 
      brandId: brandId || "", 
      modelId: modelId || "" 
    },
  });

  const [activeTab, setActiveTab] = useState<"specs" | "musicians">("specs");
  const [musiciansCount, setMusiciansCount] = useState(2);

  if (loading) return <p>Loading details...</p>;
  if (error) return (
    <div className="p-6">
      <p className="text-red-500">Error loading details: {error.message}</p>
      <p className="text-sm text-gray-600 mt-2">
        Trying to fetch model ID: {modelId} from brand ID: {brandId}
      </p>
    </div>
  );

  const model = data?.findUniqueModel;

  if (!model) return <p>No model found</p>;

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(`/models/${brandId}`)} 
        className="cursor-pointer pl-[195px] mb-6 flex items-center text-[#FF6428] hover:text-orange-600 transition font-semibold"
      >
        ← Back to Models
      </button>
      <h2 className="text-2xl text-center text-[56px] font-bold mb-4">{model.name}</h2>
      <img
        src={model.image}
        alt={model.name}
        className="w-full md:w-1/2 h-48  mx-auto object-contain mb-4"
      />

      <div className="flex gap-4 mb-4 justify-center">
        <button
          onClick={() => setActiveTab("specs")}
          className={`px-4 py-2 border-b-2 ${
            activeTab === "specs" ? "border-[#FF8A5D] font-bold text-[24px] text-[#FF8A5D]" : "text-[24px] text-[#9292A3] border-transparent"
          }`}
        >
          Specs
        </button>
        <button
          onClick={() => setActiveTab("musicians")}
          className={`px-4 py-2 border-b-2 ${
            activeTab === "musicians" ? "border-[#FF8A5D] font-bold text-[24px] text-[#FF8A5D]" : "text-[24px] text-[#9292A3] border-transparent"
          }`}
        >
          Musicians
        </button>
      </div>

      {activeTab === "specs" && (
        <div className="pl-50 pr-50 pt-10 pb-10">
          <div className="flex justify-between pb-10 font-light text-[24px]  py-1">
            <span>{model.description}</span>
          </div>
          <div className="flex justify-between  py-1">
            <span className="text-[24px] font-light">Body Wood: "<span>{model.specs.bodyWood}</span>"</span>
            
          </div>
          <div className="flex justify-between  py-1">
            <span className="text-[24px] font-light">Neck Wood: "<span>{model.specs.neckWood}</span>"</span>
            
          </div>
          <div className="flex justify-between  py-1">
            <span className="text-[24px] font-light">Fingerboard Wood: "<span>{model.specs.fingerboardWood}</span>"</span>
            
          </div>
          <div className="flex justify-between  py-1">
            <span className="text-[24px] font-light">Pickups: "<span>{model.specs.pickups}</span>"</span>
            
          </div>
          <div className="flex justify-between  py-1">
            <span className="text-[24px] font-light">Tuners: "<span>{model.specs.tuners}</span>"</span>
            
          </div>
          <div className="flex justify-between  py-1">
            <span className="text-[24px] font-light">Scale Length: "<span>{model.specs.scaleLength}</span>"</span>
            
          </div>
          <div className="flex justify-between  py-1">
            <span className="text-[24px] font-light">Bridge: "<span>{model.specs.bridge}</span>"</span>
            
          </div>
        </div>
      )}

      {activeTab === "musicians" && (
        <div className="pl-50 pr-50 pt-10 pb-10">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[]" >
  {model.musicians.slice(0, musiciansCount).map((musician, index) => (
    <div key={index} className="w-[492px] h-[549px] flex flex-col items-center bg-[#FFEFE8] rounded-[4px] shadow-md p-4">
      
      <img
        src={musician.musicianImage}
        alt={musician.name}
        className="w-[444px] h-[444px] object-cover rounded-[4px] mb-4"
      />
      
      
      <div className="w-[444px] h-[32px] flex items-center justify-center">
        <p className="text-center text-[24px] text-[#666666]">
          {musician.name}
        </p>
      </div>

      
    </div>
  ))}
</div>
          {musiciansCount < model.musicians.length && (
            <button
              onClick={() => setMusiciansCount(musiciansCount + 2)}
              className="mt-4 px-4 py-2 bg-[#FF8A5D] text-white rounded"
            >
              Load 2 More
            </button>
          )}
        </div>
      )}
    </div>
  );
}