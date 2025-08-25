import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./redux/slices/cartSlice";

const ItemDetails = ({ data }) => {
  const dispatch = useDispatch()
  return (
    <div
      data-testid="items"
      key={data.id}
      className="mx-auto w-[900px] bg-white shadow-lg p-6 border border-gray-200 flex"
    >
      <div className="w-9/12">
        <div className="mb-4">
          <h1 className="text-xl font-bold text-gray-800">{data.name}</h1>
          <h1 className="text-lg font-semibold text-green-600">
            Rs {data.price / 100 || data.defaultPrice / 100}
          </h1>
        </div>
        <div className="flex items-center mb-4">
          <span className="text-yellow-500 text-sm font-medium">
            ⭐ {data.ratings.aggregatedRating.rating} (
            {data.ratings.aggregatedRating.ratingCountV2})
          </span>
        </div>
        <div>
          <p className="text-gray-600 text-sm leading-relaxed">
            {data.description}
          </p>
        </div>
      </div>
      {data.imageId && (
        <div className="w-3/12 relative">
          <img
            src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${data.imageId}`}
            className="w-full h-40 object-cover"
          />
          < button
          data-testid="btn"
          onClick={() => dispatch(addItem(data))}
          className="absolute border bottom-2 right-0 bg-white font-bold py-2 px-4 rounded-xl">Add</button>
        </div>
      )}
    </div>
  );
};

export default ItemDetails;
