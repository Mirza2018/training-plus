import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";

const CompanyTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "Company name",
      dataIndex: "companyName",
      key: "companyName",
    },
    {
      title: "Overall Earnings",
      dataIndex: "overallEarnings",
      key: "overallEarnings",
      render: (text) => <div>${text}</div>,
    },
    {
      title: "Total Dispatched",
      dataIndex: "totalDispatched",
      key: "totalDispatched",
    },
    {
      title: "Total Dispatcher",
      dataIndex: "totalDispatcher",
      key: "totalDispatcher",
    },
    {
      title: "Total Driver",
      dataIndex: "totalDriver",
      key: "totalDriver",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          {/* View Details Tooltip */}
          <Tooltip placement="right" title="View Details">
            <button
              onClick={() => {
                setIsCustomerModalOpen(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer"
            >
              <GoEye className="text-2xl font-bold" />
            </button>
          </Tooltip>
          <Tooltip placement="right" title="Block Customer">
            <button
              onClick={() => {
                setIsBlock(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer"
            >
              <AiOutlineStop className="text-2xl font-bold text-error-color" />
            </button>
          </Tooltip>
        </Space>
      ),
    },
  ];

  const servicesData = [
    {
      id: 1,
      job: 2113,
      service: "Light Service",
      date: "2/15/25",
    },
    {
      id: 2,
      job: 2113,
      service: "Heavy Service",
      date: "2/15/25",
    },
    {
      id: 3,
      job: 2113,
      service: "Medium Service",
      date: "2/15/25",
    },
  ];
  const driversData = [
    {
      id: 1,
      name: "John Doe",
      date: "2/15/25",
    },
    {
      id: 2,
      name: "Jane Smith",
      date: "2/15/25",
    },
    {
      id: 3,
      name: "Alice Johnson",
      date: "2/15/25",
    },
  ];

  const servicesColumns = [
    {
      title: "Job",
      dataIndex: "job",
      key: "job",
    },
    {
      title: "Service",
      dataIndex: "service",
      key: "service",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
  ];

  const driversColumns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "name",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
  ];

  return (
    <div>
      <Table
        bordered
        columns={columns}
        dataSource={data} // Use the filtered data here based on selected company
        // loading={loading}
        pagination={pageSize > 0 ? { pageSize } : false}
        rowKey="id"
        scroll={{ x: true }}
      />

      <Modal
        title=""
        open={isCustomerModalOpen}
        onOk={() => setIsCustomerModalOpen(false)}
        onCancel={() => setIsCustomerModalOpen(false)}
        footer={null}
      >
        <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
          <h1 className="text-3xl font-black  text-center">Company Details</h1>
          <img
            src={AllImages.customerPic}
            alt=""
            className="w-36 aspect-square object-cover"
          />
          <p className="text-2xl font-black">{costomerData.companyName}</p>
          <p className="text-lg font-bold text-success-color">
            Registration Date : {costomerData.joiningDate}
          </p>
          <div className="bg-secondary-color rounded-2xl py-6 px-4 w-full flex flex-col gap-4 ">
            <h1 className="text-lg font-black text-center">
              Earning Breakdown
            </h1>
            <p className="text-lg font-medium ">
              Earning Breakdown :<span className="font-black">$150,000</span>
            </p>
            <p className="text-lg font-medium ">
              Towing: <span className="font-black">$50,000 </span>
            </p>
            <p className="text-lg font-medium ">
              Roadside: <span className="font-black">$50,000</span>
            </p>
            <p className="text-lg font-medium ">
              Mechanic: <span className="font-black"> $50,000</span>
            </p>
          </div>
          <h1 className="text-lg font-black text-center my-4">
            Dispatched Services History
          </h1>
          <Table bordered dataSource={servicesData} columns={servicesColumns} />
          <h1 className="text-lg font-black text-center my-4">Drivers</h1>
          <Table bordered dataSource={driversData} columns={driversColumns} />
          <button
            onClick={() => {
              setIsCustomerModalOpen(false);
              setTimeout(() => {
                setIsBlock(true);
              }, 0);
            }}
            className="px-10 py-5 rounded-2xl bg-error-color font-bold cursor-pointer"
          >
            Block User
          </button>
        </div>
      </Modal>
      <Modal
        title=""
        open={isBlock}
        onOk={() => setIsBlock(false)}
        onCancel={() => setIsBlock(false)}
        footer={null}
      >
        <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
          <h1 className="text-3xl font-black  text-center">
            Do you want to block this customer?
          </h1>
          <div className="flex gap-5 items-center justify-center">
            <button
              onClick={() => setIsBlock(false)}
              className="px-10 py-5 rounded-2xl bg-error-color font-bold cursor-pointer"
            >
              Yes
            </button>
            <button
              onClick={() => setIsBlock(false)}
              className="px-10 py-5 rounded-2xl bg-success-color font-bold cursor-pointer"
            >
              No
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CompanyTable;
