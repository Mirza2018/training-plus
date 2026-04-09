import React, { useState } from "react";
import { Button, Image, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";

import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";
import { TiBrush } from "react-icons/ti";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegTrashAlt } from "react-icons/fa";
import { getImage } from "../../../redux/lib/getImage";
import { useChallengeDeleteMutation, useChallengeEditMutation } from "../../../redux/api/adminApi";
import Editchallenges from "./Editchallenges";
import { BiSolidEdit } from "react-icons/bi";
import { toast } from "sonner";

const ChallengesTable = ({ data, meta, onPageChange, loading }) => {
  const [challengeDelete] = useChallengeDeleteMutation();
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      key: "ID",
      responsive: ["md"],
      render: (text, _, index) => (
        <p>{index + 1 + meta?.limit * (meta?.currentPage - 1)}</p>
      ),
    },
    {
      title: "Badge",
      dataIndex: "image",
      key: "image",
      render: (text) => (
        <div className="w-9  bg-transparent">
          <Image
            className="aspect-square object-contain bg-transparent"
            src={getImage(text)}
          />
        </div>
      ),
    },
    {
      title: "Challenge Name",
      dataIndex: "challengeName",
      key: "challengeName",
    },
    {
      title: "Sports",
      dataIndex: "sports",
      key: "sports",
      render: (text) => <h1 className="">{text?.name || "N/A"}</h1>,
    },
    {
      title: "Condition",
      dataIndex: "condition",
      key: "condition",
    },
    {
      title: "Count",
      dataIndex: "count",
      key: "count",
    },
    {
      title: "Days",
      dataIndex: "days",
      key: "days",
    },
    {
      title: "Point",
      dataIndex: "point",
      key: "point",
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          {/* View Details Tooltip */}
          <Tooltip placement="right" title="Edit Challenge">
            <button
              onClick={() => {
                setIsCustomerModalOpen(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer text-warning-color"
            >
              <BiSolidEdit className="text-3xl" />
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

    const handleChallengDelete = async () => {
      const toastId = toast.loading("Challeng is Deleteing");
      try {
        const res = await challengeDelete(costomerData?._id);
        toast.success(res?.data?.message || "Challeng Deleted successfully", {
          id: toastId,
          duration: 2000,
        });
        console.log(res);
        setIsBlock(false);
      } catch (error) {
        toast.error("There is some Problem please try latter", {
          id: toastId,
          duration: 2000,
        });
        console.log(error);
        setIsBlock(false);
      }
    };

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

      {/* <Modal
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
      </Modal> */}
      <Editchallenges
        isCustomerModalOpen={isCustomerModalOpen}
        setIsCustomerModalOpen={setIsCustomerModalOpen}
        costomerData={costomerData}
      />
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
              onClick={handleChallengDelete}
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
