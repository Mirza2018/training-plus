import { SearchOutlined } from "@ant-design/icons";
import { ConfigProvider, Form, Input, Modal, Table } from "antd";
import React, { useState } from "react";
 
import { IoMdAdd } from "react-icons/io";
import AllChallenges from "../../../Components/SuperAdmin/ChallengesPage/AllChallenges";
import Addchallenges from "../../../Components/SuperAdmin/ChallengesPage/Addchallenges";
import { useAllChallengeQuery } from "../../../redux/api/adminApi";
import ChallengesTable from "../../../Components/SuperAdmin/ChallengesPage/ChallengesTable";

const Challenges = () => {
  const [addCompanyDispatcher, setAddCompanyDispatcher] = useState(false);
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
  
    const { data, isLoading } = useAllChallengeQuery(filters);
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
        <div className=" w-[95%] mx-auto  flex justify-between">
          <p className="text-3xl  font-bold">Challenges</p>
          <div className="flex flex-col gap-6  ">
            <div>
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

            <button
              onClick={() => setAddCompanyDispatcher(true)}
              className="bg-main-color text-black text-base font-bold flex items-center justify-center px-3 rounded-2xl cursor-pointer py-2"
            >
              <IoMdAdd className=" font-bold text-xl" />
              Add New Challange
            </button>
          </div>

        </div>
        <Addchallenges
          addCompanyDispatcher={addCompanyDispatcher}
          setAddCompanyDispatcher={setAddCompanyDispatcher}
        />
        <div className="mt-8">
          <ChallengesTable
            data={data?.data?.attributes?.challenge}
            meta={data?.data?.attributes?.pagination}
            onPageChange={onPageChange}
            loading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default Challenges;
