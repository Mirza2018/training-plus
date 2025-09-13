import React from "react";
import SingleCards from "./SingleCards";
import { OverviewCardLogos } from "../../../../public/images/AllImages";
import { useCountQuery } from "../../../redux/api/adminApi";
import { Spin } from "antd";

const TopCards = () => {
  const { data, isLoading } = useCountQuery();
  const cardsData = [
    {
      header: "Total Users",
      text: isLoading ? <Spin /> : data?.data?.attributes?.userCount,
      image: OverviewCardLogos.t1,
    },
    {
      header: isLoading ? (
        <Spin />
      ) : data?.data?.attributes?.subscription[0]?.planName == "Sport Pro" ? (
        "Sport Pro User"
      ) : (
        "All Elite User"
      ),

      text: isLoading ? (
        <Spin />
      ) : (
        data?.data?.attributes?.subscription[0]?.userCount
      ),
      image: OverviewCardLogos.t2,
    },
    {
      header: isLoading ? (
        <Spin />
      ) : data?.data?.attributes?.subscription[1]?.planName == "Elite" ? (
        "All Elite User"
      ) : (
        "Sport Pro User"
      ),
      text: isLoading ? (
        <Spin />
      ) : (
        data?.data?.attributes?.subscription[1]?.userCount
      ),
      image: OverviewCardLogos.t3,
    },
    {
      header: "Total Earning",
      text: isLoading ? <Spin /> : `${data?.data?.attributes?.totalEarning} $`,
      image: OverviewCardLogos.t4,
    },
  ];
  console.log(data?.data?.attributes?.subscription[0]?.userCount);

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
