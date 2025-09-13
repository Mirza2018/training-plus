import React, { useEffect, useState } from "react";
import RecentCustomersTable from "./RecentCustomersTable";

import axios from "axios";
import { useAllUsersQuery } from "../../../redux/api/adminApi";
 
const RecentCustomers = () => {
    const [filters, setFilters] = useState({
      page: 1,
      limit: 3,
    });
  
    const onPageChange = (page, limit) => {
      setFilters((prev) => ({
        ...prev,
        page,
        limit,
      }));
    };

    const {
      data: userList,
      currentData,
      isLoading,
      isFetching,
      isSuccess,
    } = useAllUsersQuery(filters);
    const handleSearch = (search) => {
      setFilters((prev) => ({
        ...prev,
        search: search,
      }));
    };
  

  return (
    <div
      className="text-primary-text-color  rounded-xl "
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" mx-auto  flex items-center justify-between">
          <p className="text-xl font-bold">Recent Users</p>
        </div>
      </div>
      <RecentCustomersTable
        data={userList?.data?.attributes?.users}
        meta={userList?.data?.attributes?.pagination}
        loading={isLoading}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default RecentCustomers;
