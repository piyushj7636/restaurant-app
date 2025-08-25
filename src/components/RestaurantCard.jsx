import React from "react";

const RestaurantCard = ({resData}) => {

  const {cloudinaryImageId: imageUrl, name, avgRating: rating, sla: {deliveryTime}, cuisines, locality: area} = resData
  // console.log(resData)
  return (
  <div data-testid="resCard" className="w-80 bg-white rounded-2xl shadow-md overflow-hidden font-sans">
    {/* Image with overlay */}
    <div className="relative">
      <img
        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${imageUrl}`}
        alt={name}
        className="w-full h-40 object-cover"
      />
    </div>
    {/* Content */}
    <div className="p-4 h-36">
      <div className="font-bold text-lg mb-1">{name}</div>
      <div className="flex items-center text-green-600 font-semibold text-sm mb-1">
        <span className="mr-1">★</span>
        <span className="mr-2">{rating}</span>
        <span className="text-black font-normal">• {deliveryTime}</span>
      </div>
      <div className="text-gray-600 text-sm truncate w-full" title={cuisines}>
        {cuisines.join(", ")}
      </div>
      <div className="text-gray-400 text-sm truncate w-full" title={area}>
        {area}
      </div>
    </div>
  </div>
)}

export default RestaurantCard;
