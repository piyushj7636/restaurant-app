import { useEffect, useState } from "react"

const useRestaurantMenu = (resId) => {
	const [menuData, setMenuData] = useState([])
	const [recommendedData, setRecommendedData] = useState([])
	const [isLoading, setIsLoading] = useState(true)

	const fetchMenu = async () => {
		try {
			const response = await fetch(
				`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.6496675&lng=77.3661788&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`
			);
			if (!response.ok) {
				throw new Error("Network response was not ok");
			}
			const json = await response.json();
			setMenuData(json?.data?.cards[2]?.card.card.info);
			// setRecommendedData(
			// 	json?.data?.cards[4].groupedCard?.cardGroupMap?.REGULAR?.cards?.find(
			// 		(card) => card?.card?.card?.title === "Recommended"
			// 	).card?.card?.itemCards
			// );
			
			setRecommendedData(json?.data?.cards[4].groupedCard?.cardGroupMap?.REGULAR?.cards?.filter((category) => (category.card.card.categoryId)))
			setIsLoading(false);
		} catch (error) {
			console.error("Fetch error: ", error);
		}
	};

	useEffect(() => {
		fetchMenu()
	}, [])

	return [menuData, recommendedData, isLoading]
}

export default useRestaurantMenu