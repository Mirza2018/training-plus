import { Modal, Space, Table, Tooltip } from "antd";
import { useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";
import { GoEye } from "react-icons/go";
import { HiOutlineMail } from "react-icons/hi";
import { MdOutlineSubtitles } from "react-icons/md";
import { AllImages } from "../../../../public/images/AllImages";

const FeedbackTable = ({ data, pageSize = 0 }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  // const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  console.log(data);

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
      title: "Feedback",
      dataIndex: "Feedback",
      key: "Feedback",
    },
    {
      title: "Rating",
      dataIndex: "Rating",
      key: "Rating",
      render: () => (
        <div className={`text-center flex text-[#FACC15]`}>
          <FaStar />
          <FaStar /> <FaStar /> <FaStar />
          <FaRegStar />
        </div>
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
          <h1 className="text-3xl font-black  text-center">Users Feedback</h1>
          <img
            src={AllImages.customerPic}
            alt=""
            className="w-36 aspect-square object-cover"
          />
          <p className="text-lg font-bold ">John William</p>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
         Email :
            </p>
            <p className="text-[#00C566]"> user@exmaple.com</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
             Date :
            </p>
            <p className="text-[#00C566]">25-09-2024</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">
            Rating :
            </p>
            <p className={`text-center flex text-[#FACC15]`}>
              {" "}
              <FaStar />
              <FaStar /> <FaStar /> <FaStar />
              <FaRegStar />
            </p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1 whitespace-nowrap">
              Review :
            </p>
            <p className="text-[#00C566]">
              This app is a treasure for memory enthusiasts! With diverse
              genres, seamless navigation, and personalized recommendations,
              it&lsquo;s a delight. The audio narration is immersive, and
              offline mode ensures you&lsquo;re always connected to
              unforgettable tales. It&lsquo;s a perfect escape into captivating
              worlds—highly recommended for anyone who cherishes memories!
            </p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default FeedbackTable;
