import { SearchOutlined } from "@ant-design/icons";
import { ConfigProvider, Input } from "antd";
import React, { useState } from "react";
import Customers from "../../../Components/SuperAdmin/CustomerPage/Customers";
import { useAllUsersQuery } from "../../../redux/api/adminApi";
import CustomersTable from "../../../Components/SuperAdmin/CustomerPage/CustomersTable";

const Customer = () => {
    const [filters, setFilters] = useState({
      page: 1,
      limit: 8,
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
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl  font-bold pb-5">User&rsquo;s</p>

          <div className="flex gap-4 items-center">
            <Input
              onChange={(e) => {
                handleSearch(e.target.value);
              }}
              placeholder="Search here..."
              prefix={
                <SearchOutlined className="text-primary-color font-bold text-lg mr-2" />
              }
            />
          </div>
        </div>
        {/* <Customers
          data={userList?.data?.attributes?.users}
          meta={userList?.data?.attributes?.pagination}
          loading={isLoading}
        /> */}
        <CustomersTable
          data={userList?.data?.attributes?.users}
          meta={userList?.data?.attributes?.pagination}
          loading={isLoading}
          onPageChange={onPageChange}

        />
      </div>
    </div>
  );
};

export default Customer;
