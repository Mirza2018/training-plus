import React, { useState } from "react";
import { Button, Image, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";

import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages"; 
import { TiBrush } from "react-icons/ti";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegTrashAlt } from "react-icons/fa";
import { getImage } from "../../../redux/lib/getImage";
import EditCategories from "./EditCategories";
import { BiSolidEdit } from "react-icons/bi";
import { useCategoryDeleteMutation } from "../../../redux/api/adminApi";
import { toast } from "sonner";

const CategoriesTable = ({ data, loading, meta, onPageChange }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [categoryDelete] = useCategoryDeleteMutation();
  const [isBlock, setIsBlock] = useState(false);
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
      title: "Icon",
      dataIndex: "image",
      key: "image",
      render: (text) => (
        <Image 
          loading="lazy"
          className="!w-10 aspect-square object-contain"
          src={getImage(text)}
        />
      ),
    },
    {
      title: "Category Name",
      dataIndex: "name",
      key: "name",
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          {/* View Details Tooltip */}
          <Tooltip placement="right" title="Edit Category">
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
          <Tooltip placement="right" title="Delete Categories">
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

  const handleDeleteCategory = async () => {
    const toastId = toast.loading("Category is Deleteing");
    try {
      const res = await categoryDelete(costomerData?._id);
      toast.success(res?.data?.message || "Category Deleted successfully", {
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
      <EditCategories
        costomerData={costomerData}
        isCustomerModalOpen={isCustomerModalOpen}
        setIsCustomerModalOpen={setIsCustomerModalOpen}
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
            Do you want to Delete this Category?
          </h1>
          <div className="flex gap-5 items-center justify-center">
            <button
              onClick={handleDeleteCategory}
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

export default CategoriesTable;
