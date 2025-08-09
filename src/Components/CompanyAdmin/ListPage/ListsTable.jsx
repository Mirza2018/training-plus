import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
// import { AllImages } from "../../../../public/images/AllImages";
import CircularProgress from "./CircularProgress";
import { AllImages } from "../../../../public/images/AllImages";

const ListsTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "UID",
      dataIndex: "uid",
      key: "uid",
      responsive: ["md"],
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
    },
    {
      title: "E-mail",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Phone No",
      dataIndex: "phone",
      key: "phone",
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
          <h1 className="text-3xl font-black  text-center">Driver Details</h1>
          <img
            src={AllImages.customerPic}
            alt=""
            className="w-36 aspect-square object-cover"
          />
          <p className="text-2xl font-black">{costomerData.name}</p>
          <p className="text-lg font-bold">
            Joining Date : {costomerData.joining_date}
          </p>

          <div className="bg-secondary-color w-full p-3  rounded-xl flex flex-col gap-4 text-center">
            <h1 className="text-lg font-black">Qualifications</h1>
            <p className="font-bold">
              Last 4 of Social Security :{" "}
              <span className="text-success-color">4567</span>
            </p>
          </div>
          {/* <div className="bg-secondary-color w-full p-3 rounded-xl flex justify-between items-center gap-4 ">
            <div>
              <h1 className="text-lg font-black">Vehicle Registration</h1>
              <p className="font-bold">mason_reed_registration.pdf</p>
            </div>
            <button className="bg-white rounded-lg text-black px-2.5 py-1 font-black cursor-pointer">
              View
            </button>
          </div> */}
          {DriverQualification.map((item) => (
            <DriverInformation
              key={item.id}
              header={item.header}
              text={item.text}
            />
          ))}
          <h1 className=" font-bold mt-10">Additional Service</h1>

          <div className="bg-secondary-color w-full p-3  rounded-xl flex flex-col gap-4 text-center">
            <p className="font-bold px-10">
              I can provide towing services for light-duty vehicles and have
              experience with electric vehicle battery issues.
            </p>
          </div>

          <h1 className=" font-bold mt-6">Performance Overview</h1>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              // height: "100vh",
              backgroundColor: "#000",
            }}
          >
            <CircularProgress
              percentage={97}
              label="Response Time"
              color="#11C186"
            />
            <CircularProgress
              percentage={97}
              label="Job Competition"
              color="#FFA500"
            />
            <CircularProgress
              percentage={50}
              label="Cancel Rate"
              color="#E53935"
            />
          </div>
          <button
            onClick={() => {
              setIsCustomerModalOpen(false);
              setTimeout(() => {
                setIsBlock(true);
              }, 0);
            }}
            className="px-10 py-3 rounded-2xl bg-error-color font-bold cursor-pointer"
          >
            Block Driver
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
            Do you want to block this Driver?
          </h1>

          <div className="flex gap-5 items-center justify-center">
            <button
              onClick={() => setIsBlock(false)}
              className="px-10 py-3 rounded-2xl bg-error-color font-bold cursor-pointer"
            >
              Yes
            </button>
            <button
              onClick={() => setIsBlock(false)}
              className="px-10 py-3 rounded-2xl bg-success-color font-bold cursor-pointer"
            >
              No
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ListsTable;

const DriverInformation = ({ header, text, link }) => {
  return (
    <div className="bg-secondary-color w-full p-3 rounded-xl flex justify-between items-center gap-4 ">
      <div>
        <h1 className="text-lg font-black">{header}</h1>
        <p className="font-bold">{text}</p>
      </div>
      <button className="bg-white rounded-lg text-black px-2.5 py-1 font-black cursor-pointer">
        View
      </button>
    </div>
  );
};

const DriverQualification = [
  {
    id: 1,
    header: "Vehicle Registration",
    text: "mason_reed_registration.pdf",
  },
  {
    id: 2,
    header: "Vehicle Insurance",
    text: "mason_reed_insurance.pdf",
  },
  {
    id: 3,
    header: "Photo of your Vehicle",
    text: "mason_reed_vehicle.jpg",
  },
  {
    id: 4,
    header: "Tools for Lock Out",
    text: "mason_reed_lockout_tools.jpg",
  },
  {
    id: 5,
    header: "Tools for Jump Start",
    text: "mason_reed_jumpstart_tools.jpg",
  },
  {
    id: 6,
    header: "Tools for Tire Change",
    text: "mason_reed_tirechange_tools.jpg",
  },
  {
    id: 7,
    header: "Tools for Fuel Delivery",
    text: "mason_reed_tirechange_tools.jpg",
  },
  {
    id: 8,
    header: "Tools for Fuel Delivery",
    text: "mason_reed_tirechange_tools.jpg",
  },
];
