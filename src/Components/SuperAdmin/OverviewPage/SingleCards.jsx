import React from "react";
import {
  AllIcons,
  OverviewCardLogos,
} from "../../../../public/images/AllImages";

const SingleCards = ({ header, text, image }) => {
  return (
    <div className="flex  flex-1 gap-2 justify-between items-center bg-secondary-color rounded-xl py-[17px] px-[19px]">
      <div className="flex flex-col  gap-1">
        <h1 className="text-base font-bold">{header}</h1>
        <p className="text-3xl font-bold ">{text}</p>
      </div>
      <img src={image} className="!w-5 !h-5" alt="" />
    </div>
  );
};

export default SingleCards;
