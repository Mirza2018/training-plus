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

const EarningsTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  // const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      key: "ID",
      responsive: ["md"],
    },
    {
      title: "User Name",
      dataIndex: "User Name",
      key: "User Name",
    },
    {
      title: "Email",
      dataIndex: "Email",
      key: "Email",
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      key: "Amount",
    },
    {
      title: "Date",
      dataIndex: "Date",
      key: "Date",
    },
    {
      title: "Plan",
      dataIndex: "Plan",
      key: "Plan",
    },
    {
      title: "Transaction ID",
      dataIndex: "Transaction ID",
      key: "Transaction ID",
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
        width={400}
      >
        <div className="flex flex-col  gap-[22px] text-primary-text-color p-5">
          <h1 className="text-3xl font-black !text-start ">
            Transaction Details
          </h1>

          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <CiCalendarDate className=" text-lg" /> Date :
            </p>
            <p>{costomerData.Date}</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <TbSpaces className=" text-lg" /> Plan :
            </p>
            <p>{costomerData.Plan}</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <GrTransaction className=" text-lg" /> Transaction ID :
            </p>
            <p>1X451156676</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <MdOutlinePayment className=" text-lg" /> Payment Metod :
            </p>
            <p>Credit Card</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <LuBadgeEuro className=" text-lg" /> Amount :
            </p>
            <p className="text-[#00C566]"> {costomerData.Amount}</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default EarningsTable;
