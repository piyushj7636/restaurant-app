import React from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import useRestaurantMenu from "./utils/useRestaurantMenu";
import useOnlineStatus from "./utils/useOnlineStatus";
import ItemLists from "./ItemLists";

const RestaurantMenu = () => {
  const { resId } = useParams()
  const [menuData, recommendedData, isLoading] = useRestaurantMenu(resId)
  const onlineStatus = useOnlineStatus()

  return isLoading ? (
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 items-center justify-center">
    	{[...Array(8)].map((_, i) => <Shimmer key={i} />)}
		</div>
  ) : !onlineStatus ? (
    <h1>Looks like you are offline</h1>
  ) : (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 py-10">
      <div className="p-8 max-w-md w-full bg-white rounded-lg shadow-lg border mb-8">
        <h1 className="text-3xl font-bold mb-4 text-center">{menuData.name}</h1>
        <div className="flex justify-between text-sm text-gray-700 mb-2">
          <span className="font-medium">
            ⭐ {menuData.avgRating} ({menuData.totalRatingsString})
          </span>
          <span>{menuData.costForTwoMessage}</span>
        </div>
        <div className="text-sm text-gray-600 mb-2">
          <span className="mr-2">{menuData.cuisines?.join(", ")}</span>
        </div>
        <div className="text-sm text-gray-600 mb-2">
          <span>📍 Outlet: {menuData.locality}</span>
        </div>
        <div className="text-sm text-gray-600 mb-2">
          <span>⏱️ {menuData?.sla?.slaString}</span>
        </div>
        <div className="text-sm text-green-600 font-semibold text-center">
          🚚 Free delivery on orders above ₹199
        </div>
      </div>
      <div className="w-[80%]">
        <ItemLists data={recommendedData} />
      </div>
    </div>
  )
};

export default RestaurantMenu;
