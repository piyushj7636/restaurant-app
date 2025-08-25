import React from "react";
import { useContext, useEffect, useState } from "react";
import RestaurantCard from "../RestaurantCard";
import Shimmer from "../Shimmer";
import { useNavigate } from "react-router-dom";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredData, setFilteredData] = useState([])
  const [searchText, setSearchText] = useState("")
  const navigate = useNavigate()
  const {setUsername, loggedInUser} = useContext(UserContext)

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6496675&lng=77.3661788&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const json = await response.json();
      const restaurantData =
        json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
      setData(restaurantData);
      setFilteredData(restaurantData)
      setLoading(false);
    } catch (error) {
      console.error("Fetch error: ", error);
    }
  };

  useEffect(() => {
    fetchData()
  }, []);

  useEffect(() => {
    const filteredRestaurants = data.filter((restaurant) => restaurant.info.name.toLowerCase().includes(searchText.toLowerCase()))
    setFilteredData(filteredRestaurants)
  }, [searchText])

  return (
    <div className="px-6 py-8 bg-gray-50 min-h-screen flex items-center flex-col">
      <div>
        Username:{" "}
        <input
          className="border border-black"
          onChange={(e) => setUsername(e.target.value)}
          value={loggedInUser}
        />
      </div>

      <div className="flex w-[1000px] justify-evenly mt-5">
        <div>
          <input
            // data-testid = "searchInput"
            type="text"
            placeholder="Search restaurants..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="border border-black" />
        </div>
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Restaurants Near You
        </h2>
      </div>
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-20 items-center justify-center">
          {loading
            ? [...Array(16)].map((_, i) => <Shimmer key={i} />)
            : 
              filteredData.length > 0 ? (
              filteredData?.map((restaurant) => (
                <div
                  key={restaurant.info.id}
                  className="hover:scale-[1.02] transition-transform"
                  onClick={() => navigate(`/restaurant/${restaurant.info.id}`)}
                >
                  {/* <RestaurantCard
                    imageUrl={restaurant.info.cloudinaryImageId}
                    name={restaurant.info.name}
                    rating={restaurant.info.avgRating}
                    deliveryTime={restaurant.info.sla.deliveryTime}
                    cuisines={restaurant.info.cuisines}
                    area={restaurant.info.locality}
                  /> */}
                  <RestaurantCard resData={restaurant.info} />
                </div>
              ))
            ) : (<p className="text-gray-500 text-lg">No restaurants found</p>)}
        </div>
      </div>
    </div>
  );
};

export default Body;
