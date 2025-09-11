import { Image, Modal, Rate, Space, Table, Tooltip } from "antd";
import { useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";
import { GoEye } from "react-icons/go";
import { HiOutlineMail } from "react-icons/hi";
import { MdOutlineSubtitles } from "react-icons/md";
import { AllImages } from "../../../../public/images/AllImages";
import { Rating, Star } from "@smastrom/react-rating";
import { getImage } from "../../../redux/lib/getImage";

const FeedbackTable = ({ data, loading, meta, onPageChange }) => {
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  // const [isBlock, setIsBlock] = useState(false);
  const [costomerData, setCostomerData] = useState([]);
  // console.log(meta);
  const renderRating = (value) => (
    <Rating
      style={{ maxWidth: "20px" }}
      value={value}
      readOnly
      itemShapes={Star} // Use the imported Star component (or an array for multiple shapes)
      itemStyles={{
        activeFillColor: "gold", // Set active color
        inactiveFillColor: "gray", // Optional: Set inactive color if needed
      }}
    />
  );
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
      title: "User Name",
      dataIndex: "user",
      key: "user",
      render: (text) => <h1 className={`capitalize`}>{text?.fullName}</h1>,
    },
    {
      title: "Feedback",
      dataIndex: "text",
      key: "text",
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (text) => (
        <Rate
          disabled // Makes it read-only (equivalent to your previous readOnly)
          allowHalf // Enables fractional ratings (e.g., half-stars)
          value={text} // Use your dynamic value; supports fractions like 4.5
          style={{ fontSize: "20px" }}
        />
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
        width={400}
      >
        <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
          <h1 className="text-3xl font-black  text-center">Users Feedback</h1>
          <Image
            loading="lazy"
            src={getImage(costomerData?.user?.image)}
            alt=""
            className="!w-36 !aspect-square !object-cover"
          />
          {console.log(costomerData?.user)}
          <p className="text-lg font-bold capitalize">
            {costomerData?.user?.fullName}
          </p>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">Email :</p>
            <p className="text-[#00C566]">{costomerData?.user?.email}</p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">Date :</p>
            <p className="text-[#00C566]">
              {costomerData.createdAt?.split("T")[0]}
            </p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1">Rating :</p>
            <p className={`text-center flex `}>
              {" "}
              <Rate
                disabled // Makes it read-only (equivalent to your previous readOnly)
                allowHalf // Enables fractional ratings (e.g., half-stars)
                value={costomerData?.rating} // Use your dynamic value; supports fractions like 4.5
                style={{ fontSize: "18px" }} // Adjust size as needed (stars are smaller by default; tweak for your maxWidth equivalent)
              />
            </p>
          </div>
          <div className="flex flex-row justify-between gap-2 w-full text-base font-bold ">
            <p className="flex justify-center items-center gap-1 whitespace-nowrap">
              Review :
            </p>
            <p className="text-[#00C566]">{costomerData?.text}</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default FeedbackTable;
