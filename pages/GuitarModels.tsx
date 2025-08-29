import { useState } from "react";
import { gql } from "@apollo/client"; 
import { useQuery } from "@apollo/client/react";
import { useParams, useNavigate } from "react-router-dom";

interface Model {
  id: string;
  name: string;
  type: string;
  image: string;
  price: number;
}

interface Brand {
  id: string;
  name: string;
  origin: string;
  image: string;
  categories: string[];
  models: Model[];
}

interface BrandData {
  findUniqueBrand: Brand;
}

const brandwithmodel = gql`
  query GetBrandWithModels($id: ID!) {
    findUniqueBrand(id: $id) {
      id
      name
      origin
      image
      categories
      models {
        id
        name
        type
        image
        price
      }
    }
  }
`;

export default function GuitarModels() {
  const { brandId } = useParams<{ brandId: string }>();
  const navigate = useNavigate();

  const { loading, error, data } = useQuery<BrandData>(brandwithmodel, {
    variables: { id: brandId || "" },
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  if (loading) return <p>Loading models...</p>;
  if (error) return <p>Error loading models: {error.message}</p>;

  const brand = data?.findUniqueBrand;
  const models = brand?.models || [];
  
  const filteredModels = models
    .filter((model) =>
      model.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((model) =>
      typeFilter ? model.type === typeFilter : true
    );

  const types = Array.from(new Set(models.map((m) => m.type)));

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(`/`)} 
        className="cursor-pointer pl-[195px] mb-6 flex items-center text-[#FF6428] hover:text-orange-600 transition font-semibold"
      >
        ← Back to Brands
      </button>
      <p className="text-[44px] text-center font-bold">Check out the <span className="text-[#FF6428]">Selection</span></p>

      <div className="flex gap-4 mb-4 justify-center pt-[50px] pb-[50px]">
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-[#D0D0D0] placeholder-[#B8B8C0] text-[#B8B8C0] p-2 rounded "
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border border-[#D0D0D0] text-[#B8B8C0] p-2 rounded"
        >
          <option value="">Filter by type</option>
          {types.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredModels.map((model) => (
          <div
            key={model.id}
            className="cursor-pointer p-4 rounded "
            onClick={() => navigate(`/details/${brandId}/${model.id}`)} 
          >
            <img
              src={model.image}
              alt={model.name}
              className="w-full h-24 object-contain mb-2"
            />
            <p className="text-center font-semibold">{model.name}</p>
            <p className="text-center text-sm text-gray-500">${model.price}</p>
          </div>
        ))}
      </div>

      {filteredModels.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No models found {search ? `for "${search}"` : ""}
          {typeFilter ? ` of type "${typeFilter}"` : ""}
        </p>
      )}
    </div>
  );
}