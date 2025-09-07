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
import { useEffect, useMemo } from "react";
import { BiTrash, BiUpload } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";
import { toast } from "sonner";

import { getImage } from "../../../redux/lib/getImage";
import { useWorkoutEditMutation } from "../../../redux/api/adminApi";

const EditWorkOut = ({ isEdit, setIsEdit, data }) => {
  const [workoutEdit] = useWorkoutEditMutation();
  const [form] = Form.useForm();

  // Initial Values for the form
  const initialValues = useMemo(() => {
    return {
      title: data?.title || "",
      description: data?.description || "",
      userType: data?.userType || "athlete",
      skillLevel: data?.skillLevel || "beginner",
      ageGroup: data?.ageGroup || "youth",
      goal: data?.goal || "improve-skill",
      chaptersAll:
        data?.chapters?.map((chapter, chapterIndex) => ({
          name: chapter.name,
          videos: chapter.videos.map((video, videoIndex) => ({
            title: video.title,
            videoFile: video.videoUrl ? [getImage(video.videoUrl)] : [],
            thumbnail: video.thumbnail ? [getImage(video.thumbnail)] : [],
          })),
        })) || [],
    };
  }, [data]);

  // Upload props
  const uploadCommonProps = {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true },
  };
const getVideoDuration = (videoFile) => {
  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.preload = "metadata";

    // Check if the videoFile is valid and a proper file
    if (!videoFile || !(videoFile instanceof Blob)) {
      reject("Invalid video file");
      return;
    }

    // Handle the file as a Blob or Object URL
    const videoUrl =
      videoFile instanceof Blob ? URL.createObjectURL(videoFile) : videoFile;

    // When the video metadata is loaded, resolve with the duration
    video.onloadedmetadata = function () {
      console.log("Video loaded successfully:", video.duration); // Log the duration
      resolve(video.duration); // Video duration in seconds
    };

    // If the video file cannot be loaded, reject the promise with more information
    video.onerror = function (error) {
      console.error("Error loading video:", error); // Log the error details
      reject(`Error loading video: ${error}`);
    };

    video.src = videoUrl; // Set video source to the file URL or Blob URL
  });
};


  const handleFinish = async (values) => {
    try {
      // Prepare workoutData
      const workoutData = {
        title: values.title,
        description: values.description,
      };

      // Prepare chapters
const chapters = await Promise.all(
  values.chaptersAll.map(async (chapter, chapterIndex) => {
    const videos = await Promise.all(
      chapter.videos.map(async (video, videoIndex) => {
        let videoDuration = 0;
        try {
          // Get video duration if videoFile is available
          if (video.videoFile && video.videoFile[0]) {
            videoDuration = await getVideoDuration(
              video.videoFile[0].originFileObj
            );
          }
        } catch (error) {
          console.error(
            `Error fetching duration for video: ${video.title}`,
            error
          );
          videoDuration = 0; // Fallback to 0 if error occurs
        }

        return {
          videoIndex,
          title: video.title,
          duration: videoDuration, // Get the duration
        };
      })
    );

    return {
      chapterIndex,
      name: chapter.name,
      videos,
    };
  })
);
      console.log("To see chapters", chapters, values.chaptersAll);

      // return;
      // Prepare deleteVideos
      const deleteVideos = values.chaptersAll
        .map((chapter, chapterIndex) => ({
          chapterIndex,
          videoIndexes: chapter.videos
            .filter((video) => video.isDeleted)
            .map((video, videoIndex) => videoIndex),
        }))
        .filter((chapter) => chapter.videoIndexes.length > 0);

      // Prepare deleteChapters
      const deleteChapters = values.chaptersAll
        .map((chapter, chapterIndex) =>
          chapter.isDeleted ? chapterIndex : null
        )
        .filter((chapterIndex) => chapterIndex !== null);

      // Construct form data
      const formData = new FormData();
      formData.append("data", JSON.stringify({ workoutData, chapters }));
      formData.append("deleteVideos", JSON.stringify(deleteVideos));
      formData.append("deleteChapters", JSON.stringify(deleteChapters));

      // Append files
      formData.append("thumbnail", values.thumbnail[0].originFileObj);
      formData.append("previewVideo", values.previewVideo[0].originFileObj);

      values.chaptersAll.forEach((chapter, chapterIndex) => {
        chapter.videos.forEach((video, videoIndex) => {
          if (video.thumbnail) {
            formData.append(
              `chapter_${chapterIndex}_video_${videoIndex}_thumbnail`,
              video.thumbnail[0].originFileObj
            );
          }
          if (video.videoFile) {
            formData.append(
              `chapter_${chapterIndex}_video_${videoIndex}_videoFile`,
              video.videoFile[0].originFileObj
            );
          }
        });
      });

      // Submit the form data
      const response = await workoutEdit({ id: data._id, data: formData });
      if (response.error) {
        toast.error("Failed to update workout");
      } else {
        toast.success("Workout updated successfully");
      }
    } catch (error) {
      toast.error("An error occurred while updating the workout");
      console.log(error);
      
    }
  };

  useEffect(() => {
    if (data) {
      form.setFieldsValue(initialValues);
    }
  }, [data, form, initialValues]);

  return (
    <div>
      <Modal
        title={
          <div className="text-xl md:text-2xl font-extrabold text-[#111]">
            Edit Workout Video
          </div>
        }
        open={isEdit}
        onCancel={() => setIsEdit(false)}
        footer={null}
        width={500}
        destroyOnClose
        maskClosable={false}
      >
        <div className="max-h-[80vh] overflow-y-auto p-5 md:p-8 bg-white">
          <Form
            form={form}
            layout="vertical"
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
              <Upload {...uploadCommonProps} accept="image/*">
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
              name="previewVideo"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
              rules={[
                { required: true, message: "Please upload a preview video" },
              ]}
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

            {/* Other form items like User Type, Skill Level, etc. */}
            <Form.Item
              label={<span className="font-semibold">User Type</span>}
              name="userType"
            >
              <Select size="large" placeholder="Add user type">
                <Select.Option value="athlete">Athlete</Select.Option>
                <Select.Option value="coach">Coach</Select.Option>
                <Select.Option value="parent">Parent</Select.Option>
              </Select>
            </Form.Item>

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
                                    placeholder="Add Video title"
                                  />
                                </Form.Item>

                                <Form.Item
                                  label="Thumbnail"
                                  name={[videoField.name, "thumbnail"]}
                                  valuePropName="fileList"
                                  getValueFromEvent={(e) =>
                                    Array.isArray(e) ? e : e?.fileList
                                  }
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
                                  label="Video File"
                                  name={[videoField.name, "videoFile"]}
                                  valuePropName="fileList"
                                  getValueFromEvent={(e) =>
                                    Array.isArray(e) ? e : e?.fileList
                                  }
                                  rules={[
                                    {
                                      required: true,
                                      message: "Please upload a video file",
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
              <Button onClick={() => setIsEdit(false)} danger size="large">
                Cancel
              </Button>
              <Button
                type="primary"
                size="large"
                className="!bg-amber-500 hover:!bg-amber-600"
                onClick={() => form.submit()}
              >
                Save
              </Button>
            </div>
          </Form>
        </div>
      </Modal>
    </div>
  );
};

export default EditWorkOut;
