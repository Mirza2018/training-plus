import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";
import { FiDownload } from "react-icons/fi";
import { CiCalendarDate } from "react-icons/ci";
import { TbSpaces } from "react-icons/tb";
import { GrTransaction } from "react-icons/gr";
import { MdOutlinePayment } from "react-icons/md";
import { LuBadgeEuro } from "react-icons/lu";

const EarningsTable = ({ data, loading, meta, onPageChange }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  // const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    { 
      title: "ID",
      dataIndex: "_id",
      key: "_id",
      responsive: ["md"],
      render: (text, _, index) => (
        <p>{index + 1 + meta?.limit * (meta?.currentPage - 1)}</p>
      ),
    },
    {
      title: "User Name",
      dataIndex: "user",
      key: "user",
      render: (text) => <p className="capitalize">{text?.fullName}</p>,
    },
    {
      title: "Email",
      dataIndex: "user",
      key: "user",
      render: (text) => <p className="capitalize">{text?.email}</p>,
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => <p className="capitalize">{text?.split("T")[0]}</p>,
    },
    {
      title: "Plan",
      dataIndex: "subscription",
      key: "subscription",
      render: (text) => <p className="capitalize">{text?.planName}</p>,
    },
    {
      title: "Transaction ID",
      dataIndex: "transactionId",
      key: "transactionId",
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
        loading={loading}
        pagination={{
          current: meta?.currentPage,
          pageSize: meta?.limit,
          total: meta?.totalResults,
          onChange: onPageChange,
          showSizeChanger: true,
        }}
        rowKey="id"
        scroll={{ x: true }}
      />

      <Modal
        title=""
        open={isCustomerModalOpen}
        onOk={() => setIsCustomerModalOpen(false)}
        onCancel={() => setIsCustomerModalOpen(false)}
        footer={null}
        width={500}
      >
        <div className="flex flex-col  gap-[22px] text-primary-text-color p-5">
          <h1 className="text-3xl font-black !text-start ">
            Transaction Details
          </h1>

          <div className="grid grid-cols-2 text-start w-full  text-base font-bold ">
            <p className="flex  items-center gap-1">
              <CiCalendarDate className=" text-lg" /> Date :
            </p>
            <p>{costomerData?.createdAt?.split("T")[0]}</p>

            <p className="flex  items-center gap-1">
              <TbSpaces className=" text-lg" /> Plan :
            </p>
            <p>{costomerData?.subscription?.planName}</p>

            <p className="flex  items-center gap-1">
              <GrTransaction className=" text-lg" /> Transaction ID :
            </p>
            <p>{costomerData?.transactionId}</p>

            <p className="flex  items-center gap-1">
              <MdOutlinePayment className=" text-lg" /> Payment Metod :
            </p>
            <p>Credit Card</p>

            <p className="flex  items-center gap-1">
              <LuBadgeEuro className=" text-lg" /> Amount :
            </p>
            <p className="text-[#00C566]"> {costomerData?.amount}</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EarningsTable;
