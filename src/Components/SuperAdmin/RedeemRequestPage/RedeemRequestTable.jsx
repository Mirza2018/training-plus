import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";
import { FiDownload } from "react-icons/fi";
import { CiCalendarDate } from "react-icons/ci";
import { TbSpaces } from "react-icons/tb";
import { GrTransaction } from "react-icons/gr";
import { MdOutlinePayment, MdOutlineSubtitles } from "react-icons/md";
import { LuBadgeEuro } from "react-icons/lu";
import { HiOutlineMail } from "react-icons/hi";
import { FaRegStar } from "react-icons/fa";

const RedeemRequestTable = ({ data, pageSize = 0 }) => {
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
      title: "Item Name",
      dataIndex: "Item Name",
      key: "Item Name",
    },
    {
      title: "Points",
      dataIndex: "Points",
      key: "Points",
    },
    {
      title: "Title",
      dataIndex: "Title",
      key: "Title",
    },
    {
      title: "Status",
      dataIndex: "Status",
      key: "Status",
      render: (text) => (
        <p
          className={`text-center ${
            text == "Pending" ? "text-[#FACC15]" : "text-[#00C566]"
          }`}
        >
          {text}
        </p>
      ),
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
        <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
          <h1 className="text-3xl font-black  text-center">Users Details</h1>
          <img
            src={AllImages.customerPic}
            alt=""
            className="w-36 aspect-square object-cover"
          />
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <HiOutlineMail className=" text-lg" /> Email :
            </p>
            <p className="text-[#00C566]"> user@exmaple.com</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <MdOutlineSubtitles className=" text-lg" /> Title :
            </p>
            <p className="text-[#00C566]"> {costomerData.Title}</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
              <FaRegStar className=" text-lg" /> Points :
            </p>
            <p className="text-[#00C566]"> {costomerData.Points}</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default RedeemRequestTable;
