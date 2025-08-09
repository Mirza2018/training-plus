import React from "react";
import SingleCards from "./SingleCards";
import { OverviewCardLogos } from "../../../../public/images/AllImages";

const TopCards = () => {
  const cardsData = [
    {
      header: "Total Users",
      text: "12,394",
      image: OverviewCardLogos.t1,
    },
    {
      header: "Sport Pro User",
      text: "7,747",
      image: OverviewCardLogos.t2,
    },
    {
      header: "All Elite User",
      text: "4,647",
      image: OverviewCardLogos.t3,
    },
    {
      header: "Total Earning",
      text: "$12,000",
      image: OverviewCardLogos.t4,
    },
   
  ];
  return (
    <div className="xl:flex  grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5 mb-[46px] bg-primary-color flex-1 ">
      {cardsData.map((card, index) => (
        <SingleCards
          key={index}
          header={card.header}
          text={card.text}
          image={card.image}
        />
      ))}
    </div>
  );
};

export default TopCards;
