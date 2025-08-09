import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { FiDownload } from "react-icons/fi";
import { AllImages } from "../../../../public/images/AllImages";

const PendingJobsTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  // const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "Job ID",
      dataIndex: "jobId",
      key: "jobId",
      responsive: ["md"],
    },
    {
      title: "Customer",
      dataIndex: "customerName",
      key: "customerName",
    },
    {
      title: "Service",
      dataIndex: "service",
      key: "service",
    },
    {
      title: "Location",
      dataIndex: "customerAddress",
      key: "customerAddress",
    },
    {
      title: "Assigned By",
      dataIndex: "paymentReceived",
      key: "paymentReceived",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: () => <h1 className="text-warning-color">Pending</h1>,
    },
    {
      title: "Driver",
      dataIndex: "assignedBy",
      key: "assignedBy",
      render: () => <h1>Not Assigned</h1>,
    },
    // {
    //   title: "Action",
    //   key: "action",
    //   render: (_, record) => (
    //     <Space size="middle">
    //       {/* View Details Tooltip */}
    //       <Tooltip placement="right" title="View Details">
    //         <button
    //           onClick={() => {
    //             setIsCustomerModalOpen(true);
    //             setCostomerData(record);
    //           }}
    //           className="!p-0 cursor-pointer"
    //         >
    //           <GoEye className="text-2xl font-bold" />
    //         </button>
    //       </Tooltip>
    //       {/* <Tooltip placement="right" title="Block Customer">
    //         <button
    //           onClick={() => {
    //             setIsBlock(true);
    //             setCostomerData(record);
    //           }}
    //           className="!p-0 cursor-pointer"
    //         >
    //           <AiOutlineStop className="text-2xl font-bold text-error-color" />
    //         </button>
    //       </Tooltip> */}
    //     </Space>
    //   ),
    // },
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
        <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color p-5">
          <h1 className="text-3xl font-black  text-center">Job Details</h1>
          {/* <img
            src={AllImages.customerPic}
            alt=""
            className="w-36 aspect-square object-cover"
          /> */}
          {/* <p className="text-2xl font-black">{costomerData.name}</p>
          <p className="text-lg font-bold">
            Joining Date : {costomerData.joining_date}
          </p> */}
          <div className="flex flex-col gap-2 w-full">
            <h1 className="text-2xl font-bold  border-b-2 w-fit mb-5">
              Customer Information
            </h1>
            <h1 className="text-xl ">
              Customer Name :{" "}
              <span className="font-semibold">{costomerData.customerName}</span>
            </h1>
            <h1 className="text-xl font-medium">
              Address :{" "}
              <span className="font-semibold">
                {costomerData.customerAddress}
              </span>
            </h1>
            <h1 className="text-xl font-medium">
              Service Name :
              <span className="font-semibold"> {costomerData.service}</span>
            </h1>
            <h1 className="text-xl font-medium">
              Customer Email :{" "}
              <span className="font-semibold">
                {costomerData.customerEmail}
              </span>
            </h1>
            <h1 className="text-xl font-medium">
              Customer Phone :
              <span className="font-semibold">
                {costomerData.customerphone}
              </span>
            </h1>
          </div>
          <div className="flex flex-col gap-2 justify-start items-start w-full">
            <h1 className="text-2xl font-bold  border-b-2 w-fit mb-5">
              Driver Information
            </h1>
            <h1 className="text-xl ">
              Driver Name :{" "}
              <span className="font-semibold">{costomerData.driverName}</span>
            </h1>
            <h1 className="text-xl font-medium">
              Driver Email :{" "}
              <span className="font-semibold">{costomerData.driverEmail}</span>
            </h1>
            <h1 className="text-xl font-medium">
              Driver Phone :
              <span className="font-semibold"> {costomerData.driverPhone}</span>
            </h1>
          </div>
          <div className="flex flex-col gap-2  items-start w-full ">
            <h1 className="text-2xl font-bold  border-b-2 w-fit mb-5">
              Time Stamp
            </h1>

            <div className="grid grid-cols-2 gap-5   w-full">
              <div className="flex gap-2  justify-start ">
                <p className="size-5 bg-[#FFA500] rounded-full"></p>
                <p className="text-sm font-black">Waiting</p>
              </div>
              <div className="flex gap-2  justify-start ">
                <p className="text-sm font-black">1/06/2025</p>
                <p className="text-sm font-black">08:17</p>
              </div>
            </div>
            <div className="h-5 w-0.5 bg-white ms-2"> </div>
            <div className="grid grid-cols-2 gap-5   w-full">
              <div className="flex gap-2  justify-start ">
                <p className="size-5 bg-[#2547A6] rounded-full"></p>
                <p className="text-sm font-black">Dispatched</p>
              </div>
              <div className="flex gap-2  justify-start ">
                <p className="text-sm font-black">1/06/2025</p>
                <p className="text-sm font-black">08:17</p>
              </div>
            </div>
            <div className="h-5 w-0.5 bg-white ms-2"> </div>

            <div className="grid grid-cols-2 gap-5   w-full">
              <div className="flex gap-2  justify-start ">
                <p className="size-5 bg-[#585BF1] rounded-full"></p>
                <p className="text-sm font-black">En Route</p>
              </div>
              <div className="flex gap-2  justify-start ">
                <p className="text-sm font-black">1/06/2025</p>
                <p className="text-sm font-black">08:17</p>
              </div>
            </div>
            <div className="h-5 w-0.5 bg-white ms-2"> </div>

            <div className="grid grid-cols-2 gap-5   w-full">
              <div className="flex gap-2  justify-start ">
                <p className="size-5 bg-[#1134C1] rounded-full"></p>
                <p className="text-sm font-black">On Scene</p>
              </div>
              <div className="flex gap-2  justify-start ">
                <p className="text-sm font-black">1/06/2025</p>
                <p className="text-sm font-black">08:17</p>
              </div>
            </div>
            <div className="h-5 w-0.5 bg-white ms-2"> </div>

            <div className="grid grid-cols-2 gap-5   w-full">
              <div className="flex gap-2  justify-start ">
                <p className="size-5 bg-[#11C186] rounded-full"></p>
                <p className="text-sm font-black">Completed</p>
              </div>
              <div className="flex gap-2  justify-start ">
                <p className="text-sm font-black">1/06/2025</p>
                <p className="text-sm font-black">08:17</p>
              </div>
            </div>
          </div>
          <div className="flex gap-6 justify-start  items-start w-full ">
            <div>
              <h1 className="text-2xl font-bold  border-b-2 w-fit mb-5">
                Before Photo
              </h1>
              <img
                className="object-cover w-48   "
                src={AllImages.car1}
                alt=""
              />{" "}
            </div>
            <div>
              <h1 className="text-2xl font-bold  border-b-2 w-fit mb-5">
                After Photo
              </h1>{" "}
              <img
                className="object-cover w-48   "
                src={AllImages.car2}
                alt=""
              />
            </div>
          </div>
          <div className="flex gap-6 justify-start  items-start w-full ">
            <div>
              <h1 className="text-2xl font-bold  border-b-2 w-fit mb-5">
                Customer Signature
              </h1>
              <img
                className="object-cover w-64   "
                src={AllImages.signature}
                alt=""
              />{" "}
            </div>
          </div>
          <button
            onClick={() => {
              setIsCustomerModalOpen(false);
              // setTimeout(() => {
              //   setIsBlock(true);
              // }, 0);
            }}
            className="px-8 py-4 rounded-2xl bg-white text-black font-bold cursor-pointer flex gap-2 items-center justify-center"
          >
            <FiDownload className="text-xl" />
            Download Invoice
          </button>
        </div>
      </Modal>
      {/* <Modal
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
      </Modal> */}
    </div>
  );
};

export default PendingJobsTable;
