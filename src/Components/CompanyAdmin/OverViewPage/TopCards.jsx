import React from "react";
import SingleCards from "../../SuperAdmin/OverviewPage/SingleCards";
import { OverviewCardLogos } from "../../../../public/images/AllImages";

const TopCards = () => {
  const cardsData = [
    {
      header: "Active Job",
      text: "32",
      image: OverviewCardLogos.job,
    },
    {
      header: "Total Earning",
      text: "$1000",
      image: OverviewCardLogos.earning,
    },
    {
      header: "Pending Payout",
      text: "$1000",
      image: OverviewCardLogos.payout,
    },
    {
      header: "Drivers",
      text: "12",
      image: OverviewCardLogos.driverLogo,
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
