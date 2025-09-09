import { Image, Modal, Space, Spin, Table, Tooltip } from "antd";
import { useEffect, useState } from "react";
import { BiSolidEdit } from "react-icons/bi";
import { FaEye, FaRegTrashAlt } from "react-icons/fa";
import { toast } from "sonner";
import EditWorkOut from "../../../Pages/Role/SuperAdmin/EditWorkOut";
import {
  useWorkoutDetailsQuery,
  useWorkoutSingleDeleteMutation,
} from "../../../redux/api/adminApi";
import { getImage } from "../../../redux/lib/getImage";
import VideoPlayer from "../../UI/VideoPlayer";
import { GoDotFill } from "react-icons/go";
import { flushSync } from "react-dom";

const ServiceTable = ({ pageSize = 0, id }) => {
  const { data, isLoading } = useWorkoutDetailsQuery({ id: id, limit: 10 });
  const [deleteSingleWorkout] = useWorkoutSingleDeleteMutation();
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isBlock, setIsBlock] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [costomerData, setCostomerData] = useState(null); // Fixed: Use null instead of [] for object data
  const [modalLoading, setModalLoading] = useState(false);
  useEffect(() => {
    if (isCustomerModalOpen && costomerData) {
      setModalLoading(false);
    }
  }, [isCustomerModalOpen, costomerData]);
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
            <button
              onClick={() => {
                setModalLoading(true);
                flushSync(() => {
                  setCostomerData(record); // Force synchronous update for data
                });
                setIsCustomerModalOpen(true);
              }}
              className="!p-0 cursor-pointer"
            >
              <FaEye className="text-2xl text-success-color" />
            </button>
          </Tooltip>
          <Tooltip placement="right" title="Delete Workout">
            <button
              onClick={() => {
                flushSync(() => {
                  setCostomerData(record);
                });
                setIsBlock(true);
              }}
              className="!p-0 cursor-pointer"
            >
              <FaRegTrashAlt className="text-2xl text-error-color" />
            </button>
          </Tooltip>
          <Tooltip placement="right" title="Edit Workout">
            <button
              onClick={() => {
                flushSync(() => {
                  setCostomerData(record);
                });
                setIsEdit(true);
              }}
              className="!p-0 cursor-pointer text-warning-color"
            >
              <BiSolidEdit className="text-2xl" />
            </button>
          </Tooltip>
        </Space>
      ),
    },
  ];

  const handleDeleteWorkout = async () => {
    const toastId = toast.loading("Workout is Deleteing");
    try {
      const res = await deleteSingleWorkout(costomerData?._id);
      toast.success(res?.data?.message || "Workout Deleted successfully", {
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
        dataSource={data?.data?.attributes?.workout} // Use the filtered data here based on selected company
        loading={isLoading}
        pagination={pageSize > 0 ? { pageSize } : false}
        rowKey="id"
        scroll={{ x: true }}
      />

      <Modal
        title=""
        open={isCustomerModalOpen}
        onOk={() => {
          setIsCustomerModalOpen(false);
          setModalLoading(false);
        }}
        onCancel={() => {
          setIsCustomerModalOpen(false);
          setModalLoading(false);
        }}
        footer={null}
        width={700}
        destroyOnClose={true} // Added: Ensures modal content remounts fresh on open
      >
        {modalLoading || !costomerData ? (
          <div className="flex justify-center items-center h-64">
            <Spin size="large" />
          </div>
        ) : (
          <div className=" flex flex-col justify-center items-center gap-4 text-primary-text-color">
            <h1 className="text-3xl font-black  text-center">
              Workout Details
            </h1>

            <div className="grid sm:grid-cols-2  gap-2">
              <div className="w-44 aspect-video ">
                <h1 className="font-semibold py-2 flex justify-start items-center gap-1">
                  <GoDotFill />
                  Workout thumbnail
                </h1>
                <Image
                  key={costomerData?.thumbnail}
                  src={getImage(costomerData?.thumbnail)}
                  alt=""
                  className=" object-contain"
                />
              </div>
              <div className="w-44 aspect-video ">
                <h1 className="font-semibold py-2 flex justify-start items-center gap-1">
                  <GoDotFill />
                  Workout preview Video
                </h1>
                <video
                  key={costomerData?.previewVideo}
                  width="176"
                  height="96"
                  className="rounded-md w-fit"
                  controls
                >
                  <source
                    src={getImage(costomerData?.previewVideo)}
                    type="video/mp4"
                  />
                </video>{" "}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 w-full">
              <p className="text-lg font-bold">Workout Title :</p>
              <p className="text-lg font-normal">{costomerData?.title}</p>

              <p className="text-lg font-bold">Workout Description :</p>
              <p className="text-lg font-normal">{costomerData?.description}</p>

              <p className="text-lg font-bold">User Type :</p>
              <p className="text-lg font-normal">{costomerData?.userType}</p>

              <p className="text-lg font-bold">Age Group :</p>
              <p className="text-lg font-normal">{costomerData?.ageGroup}</p>

              <p className="text-lg font-bold">Goals :</p>
              <p className="text-lg font-normal">{costomerData?.goal}</p>
            </div>

            {costomerData?.chapters?.map((chapter, index) => (
              <div
                key={chapter?._id}
                className="border-2 border-success-color rounded w-full px-2 "
              >
                <h1 className="text-center text-xl font-medium text-success-color ">
                  {" "}
                  chapter {index + 1}{" "}
                </h1>
                <h1 className="text-lg  font-semibold pb-2">
                  {" "}
                  Chapter Name: {chapter.name}
                </h1>
                <div className="grid gap-4 pb-4">
                  {chapter?.videos.map((video, index) => (
                    <div
                      key={`video-${index}`}
                      className="border border-warning-color rounded w-full p-4 flex flex-col items-center"
                    >
                      <h1 className="text-center text-warning-color text-xl font-medium">
                        {" "}
                        video {index + 1}{" "}
                      </h1>
                      <div className="flex flex-col   w-fit">
                        <h1 className="text-lg  font-semibold">
                          video title: {video.title}
                        </h1>
                        <div className="grid sm:grid-cols-2  gap-2">
                          <div className="w-44  aspect-video ">
                            <h1 className="font-semibold py-2 flex justify-start items-center gap-1">
                              <GoDotFill />
                              Video thumbnail
                            </h1>
                            <Image
                              key={video?.thumbnail} // Fixed: Typo from thumbnai to thumbnail
                              loading="lazy"
                              src={getImage(video?.thumbnail)}
                              alt=""
                              className=" object-contain !h-24"
                            />
                          </div>
                          <div className="w-44 aspect-video ">
                            <h1 className="font-semibold py-2 flex justify-start items-center gap-1">
                              <GoDotFill />
                              Video preview
                            </h1>
                            <video
                              key={video?.videoUrl}
                              width="176"
                              height="96"
                              className="rounded-md w-fit !h-24"
                              controls
                              preload="metadata"
                            >
                              <source
                                src={getImage(video?.videoUrl)}
                                type="video/mp4"
                              />
                            </video>{" "}
                          </div>
                        </div>
                      </div>{" "}
                    </div>
                  ))}{" "}
                </div>
              </div>
            ))}

            <button
              onClick={() => {
                setIsCustomerModalOpen(false);
                setTimeout(() => {
                  setIsBlock(true);
                }, 0);
              }}
              className="px-10 py-5 rounded-2xl bg-error-color text-white font-bold cursor-pointer"
            >
              Delete this Workout
            </button>
          </div>
        )}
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
            Do you want to Delete {costomerData?.title} Workout?
            {/* {console.log(costomerData)} */}
          </h1>
          <div className="flex gap-5 items-center justify-center">
            <button
              onClick={handleDeleteWorkout}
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
