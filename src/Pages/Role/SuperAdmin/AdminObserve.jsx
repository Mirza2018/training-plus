import React from 'react';
import TopCards from '../../../Components/SuperAdmin/OverviewPage/TopCards';
import CustomersOverview_AreaChat from '../../../Components/SuperAdmin/OverviewPage/CustomersOverview_AreaChat';
import Earning_BarChart from '../../../Components/SuperAdmin/OverviewPage/Earning_BarChart';
import RecentCustomers from '../../../Components/SuperAdmin/OverviewPage/RecentCustomers';

const AdminObserve = () => {
    return (
      <div
        className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
        style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
      >
        {/* Header  */}
        <div className="bg-secondary-color w-full p-4  mb-5 rounded-tl-xl rounded-tr-xl">
          <div className=" w-[95%] mx-auto  flex items-center justify-between">
            <p className="text-3xl  font-bold">Overview</p>
          </div>
        </div>

        <TopCards />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[22px] mb-[43px]">
          <CustomersOverview_AreaChat />
          <Earning_BarChart />
        </div>
        <RecentCustomers />
      </div>
    );
};

export default AdminObserve;