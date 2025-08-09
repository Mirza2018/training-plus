import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";

const PendingPayoutsTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "UID",
      dataIndex: "UID",
      key: "UID",
      responsive: ["md"],
    },
    {
      title: "Driver",
      dataIndex: "Driver",
      key: "Driver",
    },
    {
      title: "Company",
      dataIndex: "Company",
      key: "Company",
    },
    {
      title: "Drivers Commission",
      dataIndex: "Drivers_Commission",
      key: "Drivers_Commission",
      render: (text) => <div>${text}</div>,
    },
    {
      title: "Company Received",
      dataIndex: "Company_Received",
      key: "Company_Received",
      render: (text) => <div>${text}</div>,
    },
    {
      title: "Total",
      dataIndex: "Total",
      key: "Total",
      render: (text) => <div>${text}</div>,
    },
    {
      title: "Date Completed",
      dataIndex: "Date_Completed",
      key: "Date_Completed",
    },
    {
      title: "Payment Status",
      dataIndex: "Payment_Status",
      key: "Payment_Status",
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
        <div className="flex flex-col  justify-center gap-[22px] text-primary-text-color">
          <h1 className="text-3xl font-black  text-center">Payout Details</h1>
          <div className="w-full h-0.5 bg-[#DCDCF0]"></div>

          <h1 className="text-2xl font-black">Information</h1>
          <div className="flex flex-col gap-2">
            <p className="text-xl ">
              UID: <span className="font-bold">#{costomerData.UID}</span>
            </p>
            <p className="text-xl ">
              Email: <span className="font-bold">abc@gmail.com</span>
            </p>
            {/* <p className="text-xl ">
              Transaction ID:{" "}
              <span className="font-bold">#{costomerData.transactionID}</span>
            </p> */}
            <p className="text-xl ">
              Time & Date:{" "}
              <span className="font-bold">{costomerData.Date_Completed}</span>
            </p>
            <p className="text-xl ">
              Amount: <span className="font-bold">{costomerData.Total}</span>
            </p>
            <p className="text-xl ">
              Payment Method:: <span className="font-bold">Debit Card</span>
            </p>
          </div>
          <button
            onClick={() => {
              setIsCustomerModalOpen(false);
            }}
            className={`px-10 py-5 rounded-md  font-bold text-xl cursor-pointer w-fit mx-auto ${
              costomerData.Payment_Status === "Pending"
                ? "bg-white text-black "
                : "bg-success-color text-white"
            }`}
          >
            {costomerData.Payment_Status === "Pending" ? "Make Payment" : "Paid"}
            
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default PendingPayoutsTable;
