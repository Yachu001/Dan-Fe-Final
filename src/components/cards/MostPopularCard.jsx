import React from "react";
import toprightarrowcircle from "../../assets/images/components/toprightarrowcircle.png";

const MostPopularCard = ({ image, title, offer, price, click }) => {
  return (
    <div
      onClick={click}
      className="
        group
        w-full
        flex flex-col
        overflow-hidden
        rounded-[5%]
        bg-white
        cursor-pointer
        transition-transform
        duration-300
        hover:scale-[1.02]
        shadow-sm hover:shadow-md
      "
    >
      {/* 🖼️ Image Section */}
      <div className="relative w-full aspect-[1/1] rounded-[5%] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            w-full h-full object-cover object-center
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        {/* ↗️ Corner Icon */}
        <div
          className="
            absolute bg-white
            w-[15%] aspect-square bottom-0 right-0
            rounded-tl-[1vw]
            flex justify-center items-center
            before:content-['']
            before:absolute before:w-[30%] before:h-[30%]
            before:bg-[radial-gradient(circle_at_top_left,transparent_0%,transparent_75%,white_76%,white_100%)]
            before:-top-[30%] before:-right-0
            after:content-[''] after:absolute after:w-[30%] after:h-[30%]
            after:bg-[radial-gradient(circle_at_top_left,transparent_0%,transparent_75%,white_76%,white_100%)]
            after:bottom-0 after:-left-[30%]
          "
        >
          <img
            className="w-[70%] aspect-square"
            src={toprightarrowcircle}
            alt="arrow"
          />
        </div>
      </div>

      {/* 📝 Text Section */}
      <div className="flex flex-col justify-start px-2 py-2">
        <h4
          className="
            text-[clamp(1.1rem,2vw,2.4rem)]
            font-semibold leading-tight text-gray-800
          "
        >
          {title.length > 30 ? title.slice(0, 30) + "..." : title}
        </h4>
        <h6
          className="
            text-[clamp(1.2rem,1.8vw,2.2rem)]
            font-bold text-green-600
          "
        >
          {offer}% OFF
        </h6>
        <p
          className="
            text-[clamp(1rem,1.6vw,2rem)]
            text-gray-600
          "
        >
          USD ${price}
        </p>
      </div>
    </div>
  );
};

export default MostPopularCard;
