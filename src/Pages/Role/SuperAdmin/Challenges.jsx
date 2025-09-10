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

          {/* <Modal
            title=""
            open={addCompanyDispatcher}
            onOk={() => setAddCompanyDispatcher(false)}
            onCancel={() => setAddCompanyDispatcher(false)}
            footer={null}
          >
            <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
              <h1 className="text-2xl font-black  text-center">
                Add New Dispatcher
              </h1>
              <Form
                onFinish={handleFrom}
                layout="vertical"
                className="!text-white !w-[300px]"
              >
                <h1>Dispatcher Name</h1>
                <Form.Item
                  className="w-full "
                  name="name"
                  rules={[
                    {
                      required: true,
                      message: "Please input dispatcher name!",
                    },
                  ]}
                >
                  <Input
                    placeholder="Enter Dispatcher Name"
                    className="w-full "
                  />
                </Form.Item>
                <h1>Dispatcher Email</h1>
                <Form.Item
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: "Please input dispatcher email!",
                    },
                  ]}
                >
                  <Input placeholder="Enter email" className="" />
                </Form.Item>
                <div className="text-center w-full">
                  <button
                    onClick={() => setAddCompanyDispatcher(false)}
                    type="submit"
                    className="text-black font-medium bg-white px-4 py-2 rounded w-full cursor-pointer"
                  >
                    Add Dispatcher
                  </button>
                </div>
              </Form>
            </div>
          </Modal> */}
        </div>{" "}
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
