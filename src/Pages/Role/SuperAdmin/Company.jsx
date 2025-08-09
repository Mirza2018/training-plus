import { SearchOutlined } from "@ant-design/icons";
import { ConfigProvider, Input, Modal, Space, Table, Tooltip } from "antd";
import React, { useState } from "react";
import AllCompany from "../../../Components/SuperAdmin/CompanyPage/AllCompany";
import { IoMdAdd } from "react-icons/io";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { IoCheckmarkSharp } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

const Company = () => {
  const [companyRequest, setCompanyRequest] = useState(false);
  const companyData = [
    {
      name: "Company 1",
      plan: "Basic",
      date: "2023-10-01",
    },
    {
      name: "Company 2",
      plan: "Standard",
      date: "2023-10-02",
    },
    {
      name: "Company 3",
      plan: "Premium",
      date: "2023-10-03",
    },
  ];
  const companyColumns = [
    {
      title: "Company name",
      dataIndex: "name",
      key: "job",
    },
    {
      title: "Subscription Plan",
      dataIndex: "plan",
      key: "service",
    },
    {
      title: "Action",
      key: "date",
      render: (_, record) => (
        <Space size="middle">
          {/* View Details Tooltip */}
          <Tooltip placement="right" title="View Details">
            <button className="!p-1 cursor-pointer bg-success-color rounded-full ">
              <IoCheckmarkSharp className="text-2xl font-bold" />
            </button>
          </Tooltip>
          <Tooltip placement="right" title="Block Customer">
            <button className="!p-1 cursor-pointer bg-error-color rounded-full ">
              <RxCross2 className="text-2xl font-bold " />
            </button>
          </Tooltip>
        </Space>
      ),
    },
  ];
  return (
    <div
      className="bg-highlight-color min-h-[90vh]  rounded-xl text-primary-text-color mt-5"
      style={{ boxShadow: " 0px 1px 2px 0px rgba(16, 24, 40, 0.05)" }}
    >
      {/* Header  */}
      <div className="bg-secondary-color w-full p-4   rounded-tl-xl rounded-tr-xl">
        <div className=" w-[95%] mx-auto  flex justify-between">
          <p className="text-3xl  font-bold">Company</p>
          <div className="flex flex-col gap-6 items-center ">
            <div>
              <Input
                placeholder="Search here..."
                prefix={
                  <SearchOutlined className="text-primary-color font-bold text-lg mr-2" />
                }
              />
            </div>

            <button
              onClick={() => setCompanyRequest(true)}
              className="bg-white text-black text-xl font-black flex items-center justify-center gap- px-3 rounded cursor-pointer py-2"
            >
              View New Company Request
            </button>
          </div>
          <Modal
            title=""
            open={companyRequest}
            onOk={() => setCompanyRequest(false)}
            onCancel={() => setCompanyRequest(false)}
            footer={null}
          >
            <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
              <h1 className="text-3xl font-black  text-center">
                Company Request
              </h1>

              <Table
                bordered
                dataSource={companyData}
                columns={companyColumns}
              />
            </div>
          </Modal>
        </div>
        <AllCompany />
      </div>
    </div>
  );
};

export default Company;
