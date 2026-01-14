import { UpCircleOutlined, UploadOutlined } from "@ant-design/icons";
import {
  Button,
  Divider,
  Form,
  Input,
  Modal,
  Select,
  Tooltip,
  Upload,
} from "antd";
import { useMemo } from "react";
import { BiTrash, BiUpload } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";
import { toast } from "sonner";
import { useWorkoutCreateMutation } from "../../../redux/api/adminApi";
import { CiEdit } from "react-icons/ci";
// import type { UploadProps } from "antd";

const AddWorkOut = ({ addVideo, setAddVideo, categoryId, setCategoryId }) => {
  const [workoutAdd] = useWorkoutCreateMutation();
  const [form] = Form.useForm();

  const initialValues = useMemo(
    () => ({
      chaptersAll: [
        {
          videos: [
            {
              title: "",
            },
          ],
        },
      ],
    }),
    []
  );

  const uploadCommonProps = {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true },
  };
  function getVideoDuration(videoFile) {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      video.preload = "metadata";

      // Handle the file as a Blob or Object URL
      const videoUrl =
        videoFile instanceof Blob ? URL.createObjectURL(videoFile) : videoFile;

      // When the video metadata is loaded, resolve with the duration
      video.onloadedmetadata = function () {
        resolve(video.duration); // Video duration in seconds
      };

      // If the video file cannot be loaded, reject the promise
      video.onerror = function () {
        reject("Error loading video");
      };

      video.src = videoUrl; // Set video source to the file URL or Blob URL
    });
  }

  const handleFinish = async (values) => {
    const toastId = toast.loading("Workout is adding...");

    // console.log(data);
    // console.log(values?.thumbnail[0]?.originFileObj);
    // console.log(values?.preview[0]?.originFileObj);
    // console.log(values.chapters);

    const details = [];

    // (async function () {
    for (let index = 0; index < values.chaptersAll.length; index++) {
      const chapter = values.chaptersAll[index];

      if (!chapter.videos) continue;

      const chapterDetails = {
        name: chapter.name,
        videos: [],
      };

      for (let video of chapter.videos) {
        const duration = await getVideoDuration(
          video.video[0].originFileObj
        ).catch(() => 600); // Default to 600 if error occurs

        chapterDetails.videos.push({
          title: video.title,
          duration: duration,
        });
      }

      details.push(chapterDetails);
    }

    //  console.log(details);
    // })();

    const chapterVideoThumbnail = values.chaptersAll.flatMap((chapter) =>
      chapter.videos.map((video) => video.thumbnail[0]?.originFileObj)
    );
    const chapterVideo = values.chaptersAll.flatMap((chapter) =>
      chapter.videos.map((video) => video.video[0]?.originFileObj)
    );

    // console.log(chapterVideoThumbnail, chapterVideo);

    const data = {
      sports: categoryId?.id,
      ...values,
      chapters: details,
    };
    delete data.chaptersAll;
    delete data.preview;
    delete data.thumbnail;

    const formData = new FormData();


    formData.append("data", JSON.stringify(data));
    // return;
    chapterVideoThumbnail.forEach((image) => {
      if (image) {
        formData.append("chapterVideoThumbnail", image);
      }
    });
    chapterVideo.forEach((video) => {
      if (video) {
        formData.append("chapterVideoFile", video);
      }
    });

    formData.append("thumbnail", values?.thumbnail[0]?.originFileObj);
    formData.append("previewVideo", values?.preview[0]?.originFileObj);
    try {
      const res = await workoutAdd(formData).unwrap();
      console.log(res);
      toast.success("Workout add successfully", {
        id: toastId,
        duration: 2000,
      });
      //  navigate.push("/");
      form.resetFields();
      setAddVideo(false);
   setCategoryId(null)
    } catch (error) {
      console.log(error);
      toast.error("There is an problem , please try latter", {
        id: toastId,
        duration: 2000,
      });
      setAddVideo(false);
         setCategoryId(null);
    } 
  };

  return (
    <div>
      <Modal
        title={
          <div className="text-xl md:text-2xl font-extrabold text-[#111]">
            Add Workout Video
          </div>
        }
        open={addVideo}
        onCancel={() => setAddVideo(false)}
        footer={null}
        width={500}
        destroyOnClose
        // className="[&_.ant-modal-content]:p-0"
      >
        <div className="max-h-[80vh] overflow-y-auto p-5 md:p-8 bg-white">
          <Form
            form={form}
            layout="vertical"
            initialValues={initialValues}
            onFinish={handleFinish}
            className="mx-auto w-full max-w-3xl"
          >
            <Form.Item
              label={<span className="font-semibold">Workout Title</span>}
              name="title"
              rules={[
                { required: true, message: "Please add a workout title" },
              ]}
            >
              <Input
                size="large"
                placeholder="Add Workout title"
                className="rounded-md"
              />
            </Form.Item>

            {/* <Form.Item
              label={<span className="font-semibold">Select Sports</span>}
              name="sport"
              rules={[{ required: true, message: "Please select a sport" }]}
            >
              <Select
                size="large"
                placeholder="Select Sports"
                options={[
                  { label: "Soccer", value: "soccer" },
                  { label: "Basketball", value: "basketball" },
                  { label: "Cricket", value: "cricket" },
                  { label: "Weight Lifting", value: "weight_lifting" },
                ]}
              />
            </Form.Item> */}

            <Form.Item
              label={<span className="font-semibold">Workout Description</span>}
              name="description"
              rules={[{ required: true, message: "Please add a description" }]}
            >
              <Input.TextArea
                rows={4}
                size="large"
                placeholder="Add Workout description"
                className="rounded-md"
              />
            </Form.Item>

            <Form.Item
              label={<span className="font-semibold">Workout Thumbnail</span>}
              name="thumbnail"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
              rules={[{ required: true, message: "Please upload a thumbnail" }]}
            >
              <Upload
                {...uploadCommonProps}
                accept="image/*"
                listType="picture"
              >
                <Button
                  size="large"
                  className="bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-md"
                  icon={<UpCircleOutlined className="h-4 w-4" />}
                >
                  Upload
                </Button>
              </Upload>
            </Form.Item>

            <Form.Item
              label={<span className="font-semibold">Workout Preview</span>}
              name="preview"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
              rules={[{ required: true, message: "Please upload a preview" }]}
            >
              <Upload {...uploadCommonProps} accept="video/*">
                <Button
                  size="large"
                  className="bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-md"
                  icon={<BiUpload className="h-4 w-4" />}
                >
                  Upload
                </Button>
              </Upload>
            </Form.Item>

            <Form.Item
              label={<span className="font-semibold">User Type</span>}
              name="userType"
              rules={[{ required: true, message: "Please choose a user type" }]}
            >
              <Select
                size="large"
                placeholder="Add user type"
                options={[
                  { value: "athlete", label: "Athlete" },
                  { value: "coach", label: "Coach" },
                  { value: "parent", label: "Parent" },
                ]}
              />
            </Form.Item>

            <Form.Item
              label={<span className="font-semibold">Skill Level</span>}
              name="skillLevel"
              rules={[
                { required: true, message: "Please choose a skill level" },
              ]}
            >
              <Select
                size="large"
                placeholder="Add skill level"
                options={[
                  { value: "beginner", label: "Beginner" },
                  { value: "intermediate", label: "Intermediate" },
                  { value: "advance", label: "Advance" },
                ]}
              />
            </Form.Item>

            <Form.Item
              label={<span className="font-semibold">Age Group</span>}
              name="ageGroup"
              rules={[
                { required: true, message: "Please choose an age group" },
              ]}
            >
              <Select
                size="large"
                placeholder="Add age group"
                options={[
                  { value: "youth", label: "Youth" },
                  { value: "teen", label: "Teen" },
                  { value: "adult", label: "Adult" },
                ]}
              />
            </Form.Item>

            <Form.Item
              label={<span className="font-semibold">Goal</span>}
              name="goal"
              rules={[{ required: true, message: "Please choose a goal" }]}
            >
              <Select
                size="large"
                placeholder="Add goals"
                options={[
                  { value: "improve-skill", label: "Improve Skill" },
                  { value: "strength&fitness", label: "Strength & Fitness" },
                  { value: "workout-recovery", label: "Workout Recovery" },
                  {
                    value: "enhance-mental-toughness",
                    label: "Enhance Mental Toughness",
                  },
                  {
                    value: "tryouts",
                    label: "Tryouts",
                  },
                  {
                    value: "fun&stay",
                    label: "Fun & Stay",
                  },
                  {
                    value: "compete-friends",
                    label: "Compete Friends",
                  },
                  {
                    value: "nutrition&eat ",
                    label: "Nutrition & Eat",
                  },
                ]}
              />
            </Form.Item>

            <Divider />

            <Form.List name="chaptersAll">
              {(chapterFields, { add: addChapter, remove: removeChapter }) => (
                <div className="space-y-8">
                  {chapterFields.map((chapterField, chapterIndex) => (
                    <div
                      key={chapterField.key}
                      className="rounded-lg border border-gray-200 p-4 md:p-5 bg-white"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-lg font-bold">{`Chapter ${
                          chapterIndex + 1
                        }`}</h3>
                        {chapterFields.length > 1 && (
                          <Tooltip title="Remove chapter">
                            <Button
                              danger
                              type="text"
                              onClick={() => removeChapter(chapterField.name)}
                              icon={<BiTrash className="h-4 w-4" />}
                            />
                          </Tooltip>
                        )}
                      </div>

                      <Form.Item
                        label={
                          <span className="font-semibold text-base">
                            Chapter name
                          </span>
                        }
                        name={[chapterField.name, "name"]}
                        initialValue={`Chapter ${chapterIndex + 1}`}
                        rules={[
                          {
                            required: true,
                            message: "Please add a chapter name",
                          },
                        ]}
                      >
                        <Input
                          // defaultValue={`Chapter ${chapterIndex + 1}`}
                          suffix={<CiEdit />}
                          size="large"
                          placeholder="Add chapter title"
                          className="rounded-md"
                        />
                      </Form.Item>

                      <Form.List name={[chapterField.name, "videos"]}>
                        {(
                          videoFields,
                          { add: addVideo, remove: removeVideo }
                        ) => (
                          <div className="space-y-6">
                            {videoFields.map((videoField, videoIndex) => (
                              <div
                                key={videoField.key}
                                className="rounded-md border border-gray-100 p-4 bg-gray-50"
                              >
                                <div className="mb-3 flex items-center justify-between">
                                  <p className="font-semibold">{`Video ${
                                    videoIndex + 1
                                  }`}</p>
                                  {videoFields.length > 1 && (
                                    <Tooltip title="Remove video">
                                      <Button
                                        danger
                                        type="text"
                                        onClick={() =>
                                          removeVideo(videoField.name)
                                        }
                                        icon={<BiTrash className="h-4 w-4" />}
                                      />
                                    </Tooltip>
                                  )}
                                </div>

                                <Form.Item
                                  label="Video Title"
                                  name={[videoField.name, "title"]}
                                  rules={[
                                    {
                                      required: true,
                                      message: "Please add a video title",
                                    },
                                  ]}
                                >
                                  <Input
                                    size="large"
                                    placeholder="Add Workout title"
                                  />
                                </Form.Item>

                                <Form.Item
                                  label="Workout Thumbnail"
                                  name={[videoField.name, "thumbnail"]}
                                  valuePropName="fileList"
                                  getValueFromEvent={(e) =>
                                    Array.isArray(e) ? e : e?.fileList
                                  }
                                  rules={[
                                    {
                                      required: true,
                                      message: "Upload a thumbnail",
                                    },
                                  ]}
                                >
                                  <Upload
                                    {...uploadCommonProps}
                                    accept="image/*"
                                  >
                                    <Button
                                      size="large"
                                      className="bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-md"
                                      icon={
                                        <UploadOutlined className="h-4 w-4" />
                                      }
                                    >
                                      Upload
                                    </Button>
                                  </Upload>
                                </Form.Item>

                                <Form.Item
                                  label="Workout Video"
                                  name={[videoField.name, "video"]}
                                  valuePropName="fileList"
                                  getValueFromEvent={(e) =>
                                    Array.isArray(e) ? e : e?.fileList
                                  }
                                  rules={[
                                    {
                                      required: true,
                                      message: "Upload a workout video",
                                    },
                                  ]}
                                >
                                  <Upload
                                    {...uploadCommonProps}
                                    accept="video/*"
                                  >
                                    <Button
                                      size="large"
                                      className="bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-md"
                                      icon={
                                        <UpCircleOutlined className="h-4 w-4" />
                                      }
                                    >
                                      Upload
                                    </Button>
                                  </Upload>
                                </Form.Item>
                              </div>
                            ))}

                            <Button
                              onClick={() => addVideo()}
                              icon={<IoMdAdd className="h-4 w-4" />}
                              className="bg-amber-100 hover:bg-amber-200 text-yellow-800 font-semibold rounded-md"
                            >
                              Add More Video
                            </Button>
                          </div>
                        )}
                      </Form.List>
                    </div>
                  ))}

                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <Button
                      onClick={() => addChapter({ videos: [{ title: "" }] })}
                      icon={<IoMdAdd className="h-4 w-4" />}
                      className="bg-amber-400 hover:bg-amber-500 text-black font-semibold rounded-md"
                    >
                      Add More Chapter
                    </Button>
                  </div>
                </div>
              )}
            </Form.List>

            <Divider />

            <div className="flex items-center justify-end gap-3">
              <Button onClick={() => setAddVideo(false)} danger size="large">
                Cancel
              </Button>
              <Button
                type="primary"
                size="large"
                className="!bg-amber-500 hover:!bg-amber-600"
                onClick={() => form.submit()}
              >
                Add
              </Button>
            </div>
          </Form>
        </div>
      </Modal>
    </div>
  );
};

export default AddWorkOut;
