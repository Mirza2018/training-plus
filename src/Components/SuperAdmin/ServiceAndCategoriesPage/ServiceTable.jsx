import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages, CategoryLogos } from "../../../../public/images/AllImages";

const ServiceTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "Icon",
      dataIndex: "service_name",
      key: "service_name",
      render: () => (
        <div>
          <img
            className="w-10 aspect-square rounded-full object-cover"
            src={CategoryLogos.categoryLogo}
          />
        </div>
      ),
    },
    {
      title: "Service Name",
      dataIndex: "service_name",
      key: "service_name",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Short Description",
      dataIndex: "short_description",
      key: "short_description",
    },
    {
      title: "Base",
      dataIndex: "base",
      key: "base",
    },
    {
      title: "Mileage Fee (Per mile)",
      dataIndex: "mileage_fee_per_mile",
      key: "mileage_fee_per_mile",
    },
    {
      title: "Toll Fee",
      dataIndex: "toll_fee",
      key: "toll_fee",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          {/* <button>
            <img src={CategoryLogos.editIcon} alt="" />
          </button>
          <button>
            <img src={CategoryLogos.deleteIcon} alt="" />
          </button> */}
          {/* View Details Tooltip */}
          <Tooltip placement="right" title="View Details">
            <button
              onClick={() => {
                setIsCustomerModalOpen(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer"
            >
              <img src={CategoryLogos.editIcon} alt="" />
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
              <img src={CategoryLogos.deleteIcon} alt="" />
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
            Service Details
          </h1>
          <img
            src={CategoryLogos.categoryLogo}
            alt=""
            className="w-36 aspect-square object-cover"
          />
          <p className="text-2xl font-black">{costomerData.name}</p>
          {/* <p className="text-lg font-bold">
            Joining Date : {costomerData.joining_date}
          </p> */}

          <button
            onClick={() => {
              setIsCustomerModalOpen(false);
              setTimeout(() => {
                setIsBlock(true);
              }, 0);
            }}
            className="px-10 py-5 rounded-2xl bg-error-color font-bold cursor-pointer"
          >
            Delete Service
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
            Do you want to Delete this Service?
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

export default ServiceTable;
