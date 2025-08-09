import { SearchOutlined } from "@ant-design/icons";
import { ConfigProvider, Input } from "antd";
import React from "react";
import AllTransactions from "../../../Components/CompanyAdmin/TransactionsPage/AllTransactions";
// import AllTransactions from "../../../Components/SuperAdmin/TransactionsPage/AllTransactions";

const TransactionsCompany = () => { 
  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex items-center justify-between">
          <p className="text-3xl  font-bold">Transactions</p>
          <div className="flex gap-4 items-center">
            <Input
              placeholder="Search here..."
              prefix={
                <SearchOutlined className="text-primary-color font-bold text-lg mr-2" />
              }
            />
          </div>
        </div>
        <AllTransactions />
      </div>
    </div>
  );
};

export default TransactionsCompany;
