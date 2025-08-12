import React, { useState } from "react";
import { Button, Input, Modal, Space, Table, Tooltip } from "antd";
import { GoEye } from "react-icons/go";

import { AiOutlineStop } from "react-icons/ai";
import { AllImages } from "../../../../public/images/AllImages";
import { TiBrush } from "react-icons/ti";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegTrashAlt } from "react-icons/fa";
import { LiaEdit } from "react-icons/lia";

const FAQsTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  // const columns = [
  //   {
  //     title: "ID",
  //     dataIndex: "ID",
  //     key: "ID",
  //     responsive: ["md"],
  //   },
  //   {
  //     title: "Quote",
  //     dataIndex: "Icon",
  //     key: "Icon",
  //     render: (text) => (
  //       <div className="flex justify-center items-center">
  //         <img
  //           className="w-96 aspect-auto object-contain"
  //           src={AllImages.quote}
  //           alt=""
  //         />
  //       </div>
  //     ),
  //   },

  //   {
  //     title: "Action",
  //     key: "action",
  //     render: (_, record) => (
  //       <Space size="middle">
  //         {/* View Details Tooltip */}
  //         <Tooltip placement="right" title="View Details">
  //           <button
  //             onClick={() => {
  //               setIsCustomerModalOpen(true);
  //               setCostomerData(record);
  //             }}
  //             className="!p-0 cursor-pointer"
  //           >
  //             <GoEye className="text-2xl font-bold" />
  //           </button>
  //         </Tooltip>
  //         <Tooltip placement="right" title="Delete Challenge">
  //           <button
  //             onClick={() => {
  //               setIsBlock(true);
  //               setCostomerData(record);
  //             }}
  //             className="!p-0 cursor-pointer"
  //           >
  //             <FaRegTrashAlt className="text-2xl font-bold text-error-color" />
  //           </button>
  //         </Tooltip>
  //       </Space>
  //     ),
  //   },
  // ];
  console.log(data);

  return (
    <div className="">
      {/* <Table
        bordered
        columns={columns}
        dataSource={data} // Use the filtered data here based on selected company
        // loading={loading}
        pagination={pageSize > 0 ? { pageSize } : false}
        rowKey="id"
        scroll={{ x: true }}
      /> */}
      {data.map((faq) => (
        <div
          className="mt-10 py-4 px-3 bg-secondary-color  rounded-sm"
          key={faq?.question}
        >
          <h1 className="text-2xl font-bold pb-4">{faq?.question}</h1>
          <p className="text-xl font-font">{faq?.answer}</p>
          <div className="border-t border-[#E1E1E1] my-4"></div>
          <div className="flex justify-end items-center gap-4 ">
            <Tooltip placement="right" title="View Details">
              <button
                onClick={() => {
                  setIsCustomerModalOpen(true);
                  setCostomerData(faq);
                }}
                className=" cursor-pointer flex text-sm font-bold items-center gap-2.5 border border-[#D6B83F] p-2.5 rounded-sm text-[#D6B83F]"
              >
                <LiaEdit className=" font-bold text-lg " />
                Edit
              </button>
            </Tooltip>
            <Tooltip placement="right" title="Delete FAQ">
              <button
                onClick={() => {
                  setIsBlock(true);
                  setCostomerData(faq);
                }}
                className=" cursor-pointer flex text-sm font-bold items-center gap-2.5 border border-[#E53935] p-2.5 rounded-sm text-[#E53935]"
              >
                <FaRegTrashAlt className=" font-bold " />
                Delete
              </button>
            </Tooltip>
          </div>
        </div>
      ))}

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
          <p className="text-2xl font-black">{costomerData.question}</p>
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
            Do you want to Delete this FAQ?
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

export default FAQsTable;
