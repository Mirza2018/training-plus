import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";

import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";
import { TiBrush } from "react-icons/ti";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegTrashAlt } from "react-icons/fa";

const ChallengesTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      key: "ID",
      responsive: ["md"],
    },
    {
      title: "Badge",
      dataIndex: "Badge",
      key: "Badge",
      render: (text) => <p className="text-3xl">{text}</p>,
    },
    {
      title: "Challenge Name",
      dataIndex: "Challenge Name",
      key: "emaiChallenge Name",
    },
    {
      title: "Sports",
      dataIndex: "Sports",
      key: "Sports",
    },
    {
      title: "Condition",
      dataIndex: "Condition",
      key: "Condition",
    },
    {
      title: "Count",
      dataIndex: "Count",
      key: "Count",
    },
    {
      title: "Days",
      dataIndex: "Days",
      key: "Days",
    },
    {
      title: "Point",
      dataIndex: "Point",
      key: "Point",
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
          <Tooltip placement="right" title="Delete Challenge">
            <button
              onClick={() => {
                setIsBlock(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer"
            >
              <FaRegTrashAlt className="text-2xl font-bold text-error-color" />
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
          <h1 className="text-3xl font-black  text-center">
            Dispatcher Detail
          </h1>
          <img
            src={AllImages.customerPic}
            alt=""
            className="w-36 aspect-square object-cover"
          />
          <p className="text-2xl font-black">{costomerData.name}</p>
          <p className="text-lg font-bold">
            Joining Date : {costomerData.joining_date}
          </p>

          <button
            onClick={() => {
              setIsCustomerModalOpen(false);
              setTimeout(() => {
                setIsBlock(true);
              }, 0);
            }}
            className="px-10 py-3.5 rounded-2xl bg-error-color font-bold cursor-pointer"
          >
            Block Dispatcher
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
            Do you want to Delete this Challange?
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

export default ChallengesTable;
