import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages, CategoryLogos } from "../../../../public/images/AllImages";
import { useWorkoutDetailsQuery } from "../../../redux/api/adminApi";
import { BiSolidEdit } from "react-icons/bi";
import EditWorkOut from "../../../Pages/Role/SuperAdmin/EditWorkOut";
import { getImage } from "../../../redux/lib/getImage";

const ServiceTable = ({ pageSize = 0, id }) => {
  const { data, isLoading } = useWorkoutDetailsQuery({ id: id, limit: 10 });
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  // console.log(data?.data?.attributes);

  const columns = [
    {
      title: "UID",
      dataIndex: "_id",
      key: "_id",
      render: (_, record, index) => <p className="capitalize">{index + 1}</p>,
    },

    {
      title: "Workout Title",
      dataIndex: "title",
      key: "title",
      render: (text) => <p className="capitalize">{text}</p>,
    },
    {
      title: "User Type",
      dataIndex: "userType",
      key: "userType",
      render: (text) => <p className="capitalize">{text}</p>,
    },
    {
      title: "Age Group",
      dataIndex: "ageGroup",
      key: "ageGroup",
      render: (text) => <p className="capitalize">{text}</p>,
    },
    {
      title: "Goals",
      dataIndex: "goal",
      key: "goal",
      render: (text) => <p className="capitalize">{text}</p>,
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
            {/* {console.log(getImage(record.thumbnail))} */}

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
          <Tooltip placement="right" title="Edit Workout">
            <button
              onClick={() => {
                setIsEdit(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer"
            >
              <BiSolidEdit className="text-2xl" />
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
        dataSource={data?.data?.attributes} // Use the filtered data here based on selected company
        loading={isLoading}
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
          <h1 className="text-3xl font-black  text-center">Service Details</h1>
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
      <EditWorkOut setIsEdit={setIsEdit} isEdit={isEdit} data={costomerData} />
    </div>
  );
};

export default ServiceTable;
