import React, { useReducer } from "react";
interface Goods {
  count: number;
}

type Action = { type: "add" } | { type: "minus" };

const reducer = (goods: Goods, action: Action): Goods => {
  switch (action.type) {
    case "add":
      return { count: goods.count + 1 };
    case "minus":
      return { count: goods.count - 1 };
    default:
      throw new Error("mistake");
  }
};

type Card = {
  image: string;
  product: string;
  price: number;
  button: string;
  button1: string;
};
import { BsCartDashFill } from "react-icons/bs";
import { BsFillCartPlusFill } from "react-icons/bs";
const functionClick = () => {
  const [goods, dispatch] = useReducer(reducer, { count: 0 });
};

const Cart = ({ image, product, price, button, button1 }: Card) => {
  return (
    <>
      <div
        className="w-60 h-75 hover:shadow-2xl hover:-translate-y-1 transition-transform-rotate duration-200
 justify-between bg-blue-300 items-center pb-3 flex flex-col rounded-3xl"
      >
        <div
          style={{ backgroundImage: `url(${image})` }}
          className="w-60 h-45  rounded-t-3xl bg-no-repeat bg-center bg-green-400 bg-cover"
        ></div>
        <div className="w-50 h-10 flex items-center justify-between ">
          <div className="text-2xl text-black">{product}</div>
          <div className="text-2xl text-black">${price}</div>
        </div>
        <div className="w-40 justify-between flex h-10 ">
          <button
            onClick={() => dispatch({ type: "add" })}
            className="w-18 flex items-center justify-center"
          >
            {/* {button} */}
            <BsCartDashFill className="text-2xl" />
          </button>
          <button className="w-18 flex items-center hover:border-5 bg-blue-700 justify-center hover:border-white">
            {/* {button1} */}
            <BsFillCartPlusFill className="text-2xl  " />
          </button>
        </div>
      </div>
    </>
  );
};

export default Cart;
