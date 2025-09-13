import React, { useState } from "react";
import { Button, Image, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";
import { MdEmail } from "react-icons/md";
import { useUsersBanMutation, useUsersUnbanMutation } from "../../../redux/api/adminApi";
import { toast } from "sonner";
import { CgUnblock } from "react-icons/cg";
import { getImage } from "../../../redux/lib/getImage";

const RecentCustomersTable = ({ data, loading, meta, onPageChange }) => {
  const [userBan] = useUsersBanMutation();
  const [userUnban] = useUsersUnbanMutation();
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  const columns = [
    {
      title: "UID",
      dataIndex: "uid",
      key: "uid",
      responsive: ["md"],
      render: (text, _, index) => (
        <p>{index + 1 + meta?.limit * (meta?.currentPage - 1)}</p>
      ),
    },
    {
      title: "User Name",
      dataIndex: "fullName",
      key: "fullName",
    },
    {
      title: "User Type",
      dataIndex: "userType",
      key: "userType",
    },
    {
      title: "User Status",
      dataIndex: "planName",
      key: "planName",
    },
    {
      title: "E-mail",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Join Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (text) => <p>{text.split("T")[0]}</p>,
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
          <Tooltip
            placement="right"
            title={`${record?.isBan == true ? "Unban User" : "Ban User"} `}
          >
            <button
              onClick={() => {
                setIsBlock(true);
                setCostomerData(record);
              }}
              className="!p-0 cursor-pointer"
            >
              {record?.isBan ? (
                <CgUnblock className="text-3xl  text-success-color" />
              ) : (
                <AiOutlineStop className="text-2xl font-extrabold text-error-color" />
              )}
            </button>
          </Tooltip>
        </Space>
      ),
    },
  ];

    const handleBan = async () => {
      const toastId = toast.loading("User is Baning");
      try {
        const res = await userBan(costomerData?._id);
        toast.success("User is Ban successfully", {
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
    const handleUnBan = async () => {
      const toastId = toast.loading("User is Unbaning");
      try {
        const res = await userUnban(costomerData?._id);
        toast.success("User is Unban successfully", {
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

           <Modal
             title=""
             open={isCustomerModalOpen}
             onOk={() => setIsCustomerModalOpen(false)}
             onCancel={() => setIsCustomerModalOpen(false)}
             footer={null}
           >
             <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
               <h1 className="text-3xl font-black  text-center">Users Details</h1>
               <Image
                 src={getImage(costomerData?.image)}
                 alt="Profile pic"
                 className="!w-36 !aspect-square !object-cover"
               />
               <p className="text-2xl font-black">{costomerData.name}</p>
     
               <div className="flex justify-between  w-full border-b border-[#E1E1E1] pb-2">
                 <p className="text-base font-bold whitespace-nowrap flex items-center gap-2">
                   <MdEmail /> Email:
                 </p>
                 <p className="text-base  font-bold">{costomerData.email}</p>
               </div>
               <div className="flex justify-between  w-full border-b border-[#E1E1E1] pb-2">
                 <p className="text-base  font-bold">Join Date :</p>
                 <p className="text-base  font-bold">
                   {costomerData?.createdAt?.split("T")[0]}
                 </p>
               </div>
     
               <button
                 onClick={() => {
                   setIsCustomerModalOpen(false);
                   setTimeout(() => {
                     setIsBlock(true);
                   }, 0);
                 }}
                 className={`px-10 py-5 rounded-2xl ${
                   costomerData.isBan ? "bg-success-color" : "bg-error-color"
                 }  font-bold cursor-pointer text-white`}
               >
                 {costomerData.isBan ? "Unban User" : "Ban User"}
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
            Do you want to {costomerData.isBan ? "Unban" : "Ban"} this user?
          </h1>
          <div className="flex gap-5 items-center justify-center">
            {costomerData.isBan ? (
              <button
                onClick={handleUnBan}
                className="px-10 py-5 rounded-2xl bg-error-color font-bold cursor-pointer"
              >
                Yes
              </button>
            ) : (
              <button
                onClick={handleBan}
                className="px-10 py-5 rounded-2xl bg-error-color font-bold cursor-pointer"
              >
                Yes
              </button>
            )}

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

export default RecentCustomersTable;
