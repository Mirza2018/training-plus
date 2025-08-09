import React from "react";
import TopCards from "../../../Components/CompanyAdmin/OverViewPage/TopCards";
import Earning_BarChart from "../../../Components/CompanyAdmin/OverViewPage/Earning_BarChart";
import RecentNotification from "../../../Components/CompanyAdmin/OverViewPage/RecentNotification";
import PendingJobs from "../../../Components/CompanyAdmin/OverViewPage/PendingJobs";

const CompanyOverview = () => {
  return (
    <div className="text-primary-text-color mt-5">
      <div className="xl:grid grid-cols-11 gap-9 flex flex-col ">
        <div className="col-span-8 flex flex-col justify-between ">
          <TopCards />
          <Earning_BarChart />
        </div>
        <div className="col-span-3">
          <RecentNotification />
        </div>
      </div>

      <PendingJobs />
    </div>
  );
};

export default CompanyOverview;
