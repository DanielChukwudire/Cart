import React from "react";
import Cart from "./Cart";
import pic2 from "./assets/ctruck.jpg";
import pic1 from "./assets/jersy.jpg";
import pic3 from "./assets/iphone17.jpg";
import pic4 from "./assets/macbook.jpg";
import { useReducer } from "react";
interface Goods {
  count: number;
}

type Action = { type: "add" };
const reducer = (goods: Goods, action: Action): Goods => {
  switch (action.type) {
    case "add":
      return {
        count: goods.count + 1,
      };
    default:
      throw new Error();
  }
};

const functionClick = () => {
  const [goods, dispatch] = useReducer(reducer, { count: 0 });
};
const Jumia: React.FC = () => {
  return (
    <body className="w-100% h-100vh bg-white flex pt-20 pl-20 pr-20">
      <div className="flex justify-between w-300 h-150  flex-wrap">
        <Cart image={pic1} product="Jersey" price={50} button onclick />
        <Cart
          image={pic2}
          product="Cybertruck "
          price={2000}
          button
          onclick={functionClick}
        />
        <Cart image={pic3} product="Iphone 17" price={1300} button={onclick} />
        <Cart
          image={pic4}
          product="Macbook Pro"
          price={1000}
          button1={onclick}
        />
      </div>
    </body>
  );
};

export default Jumia;
