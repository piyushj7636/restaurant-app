import { IoIosArrowDown } from "react-icons/io";
import React, { useState } from "react";
import ItemDetails from "./ItemDetails";

const ItemLists = ({ data }) => {
  const [openItemIndex, setOpenItemIndex] = useState(null)
  return (
    <div>
      {data?.map((item, idx) => (
        <div key={item?.card?.card?.title}>
          <div>
            <div
              onClick={() =>
                setOpenItemIndex(openItemIndex === idx ? null : idx)
              }
              className="mx-auto w-[1000px] bg-amber-100 my-4 py-4 px-4 flex justify-between font-bold cursor-pointer"
            >
              <h1>{item?.card?.card?.title}</h1>
              <span>
                {!item?.card?.card?.categories &&
                <IoIosArrowDown />
                }
              </span>
            </div>
            {openItemIndex === idx && (
              <div>
                {!item?.card?.card?.categories &&
                  item?.card?.card?.itemCards.map((item, i) => (
                    <ItemDetails key={i} data={item.card.info} />
                  ))}
              </div>
            )}
          </div>
          {item?.card?.card?.categories &&
            item?.card?.card?.categories.map((cat, catIdx) => (
              <div key={cat.categoryId}>
                <div
                  // onClick={() => setShowItems(!showItems)}
                  onClick={() =>
                    setOpenItemIndex(openItemIndex === `${idx}-${catIdx}` ? null : `${idx}-${catIdx}`)
                  }
                  className="w-[1000px] bg-amber-100 mx-auto my-4 py-4 px-4 flex justify-between text-sm cursor-pointer"
                >
                  <h1>{cat.title}</h1>
                  <span>
                    <IoIosArrowDown />
                  </span>
                </div>
                {openItemIndex === `${idx}-${catIdx}` && (
                  <div>
                    {cat.itemCards.map((item, i) => (
                      <ItemDetails key={i} data={item.card.info} />
                    ))}
                  </div>
                )}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default ItemLists;
