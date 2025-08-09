import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";
// import { AllImages } from "../../../../public/images/AllImages";

const TransactionsTable = ({ data, pageSize = 0 }) => {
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
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Service",
      dataIndex: "service",
      key: "service",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (text) => <div>${text}</div>,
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
          {/* <Tooltip placement="right" title="Block Customer">
            <button
              onClick={() => {
                setIsBlock(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer"
            >
              <AiOutlineStop className="text-2xl font-bold text-error-color" />
            </button>
          </Tooltip> */}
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
          <h1 className="text-3xl font-black  text-center">
            Transaction Details
          </h1>
          <div className="w-full h-0.5 bg-[#DCDCF0]"></div>
          <img
            src={AllImages.customerPic}
            alt=""
            className="w-52 aspect-square object-cover rounded-xl mx-auto"
          />
          <p className="text-2xl font-black mx-auto">{costomerData.name}</p>

          <h1 className="text-2xl font-black">Information</h1>
          <div className="flex flex-col gap-2">
            <p className="text-xl ">
              UID: <span className="font-bold">#{costomerData.uid}</span>
            </p>
            <p className="text-xl ">
              Email: <span className="font-bold">{costomerData.email}</span>
            </p>
            <p className="text-xl ">
              Transaction ID:{" "}
              <span className="font-bold">{costomerData.transactionID}</span>
            </p>
            <p className="text-xl ">
              Time & Date:{" "}
              <span className="font-bold">{costomerData.date}</span>
            </p>
            <p className="text-xl ">
              Amount: <span className="font-bold">$ {costomerData.amount}</span>
            </p>
            <p className="text-xl ">
              Payment Method::{" "}
              <span className="font-bold">{costomerData.paymentMethod}</span>
            </p>
          </div>
          {/* <button
            onClick={() => {
              setIsCustomerModalOpen(false);
            }}
            className="px-10 py-5 rounded-2xl bg-error-color font-bold cursor-pointer"
          >
            Block User
          </button> */}
        </div>
      </Modal>
    </div>
  );
};

export default TransactionsTable;
