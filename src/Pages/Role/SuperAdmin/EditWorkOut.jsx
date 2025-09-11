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
import { CiEdit } from "react-icons/ci";

import { getImage } from "../../../redux/lib/getImage";
import { useWorkoutEditMutation } from "../../../redux/api/adminApi";

const EditWorkOut = ({ isEdit, setIsEdit, data }) => {
  const [workoutEdit] = useWorkoutEditMutation();
  const [form] = Form.useForm();

  // Initial Values for the form
  const chaptersAll = (data?.chapters ?? []).map((ch, chIdx) => ({
    name: ch.name,
    originalIndex: chIdx,
    videos: (ch?.videos ?? []).map((v, vIdx) => ({
      title: v.title,
      duration: v.duration,
      originalVideoIndex: vIdx,
      thumbnail: v.thumbnail
        ? [
            {
              uid: `-${chIdx}-${vIdx}-thumb`,
              name: "thumbnail.png",
              status: "done",
              url: getImage(v.thumbnail),
            },
          ]
        : [],
      videoFile: v.videoUrl
        ? [
            {
              uid: `-${chIdx}-${vIdx}-video`,
              name: "video.mp4",
              status: "done",
              url: getImage(v.videoUrl),
            },
          ]
        : [],
    })),
  }));
  const initialValues = useMemo(() => {
    return {
      title: data?.title,
      description: data?.description,
      userType: data?.userType,
      skillLevel: data?.skillLevel,
      ageGroup: data?.ageGroup,
      goal: data?.goal,
      thumbnail: data?.thumbnail
        ? [
            {
              uid: "-thumb",
              name: "thumb.png",
              status: "done",
              url: getImage(data?.thumbnail),
            },
          ]
        : [],
      previewVideo: data?.previewVideo
        ? [
            {
              uid: "-prev",
              name: "prev.mp4",
              status: "done",
              url: getImage(data?.previewVideo),
            },
          ]
        : [],
      chaptersAll,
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
        // console.log("Video loaded successfully:", video.duration);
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
    const toastId = toast.loading("Workout is Updateing...");
    try {
      // Prepare workoutData
      const workoutData = {
        title: values.title,
        description: values.description,
        userType: values?.userType,
        skillLevel: values?.skillLevel,
        ageGroup: values?.ageGroup,
        goal: values?.goal,
      };


      // Original chapters for comparison
      const originalChapters = data.chapters;

      // Compute deleteChapters: original indices not present in values.chaptersAll
      const existingChapterOriginalIndices = new Set(
        values.chaptersAll
          .filter((chapter) => chapter.originalIndex !== undefined)
          .map((chapter) => chapter.originalIndex)
      );
      const deleteChapters = [];
      for (let i = 0; i < originalChapters.length; i++) {
        if (!existingChapterOriginalIndices.has(i)) {
          deleteChapters.push(i);
        }
      }

      // Compute deleteVideos: for each existing chapter, missing video indices
      const deleteVideos = [];
      for (let chapter of values.chaptersAll) {
        if (chapter.originalIndex === undefined) continue; // New chapter, no deletes
        const origChapterIndex = chapter.originalIndex;
        const originalVideos = originalChapters[origChapterIndex].videos;
        const existingVideoOriginalIndices = new Set(
          chapter.videos
            .filter((video) => video.originalVideoIndex !== undefined)
            .map((video) => video.originalVideoIndex)
        );
        const delVids = [];
        for (let j = 0; j < originalVideos.length; j++) {
          if (!existingVideoOriginalIndices.has(j)) {
            delVids.push(j);
          }
        }
        if (delVids.length > 0) {
          deleteVideos.push({
            chapterIndex: origChapterIndex,
            videoIndexes: delVids,
          });
        }
      }

      // Determine send indices for chapters (original or new sequential)
      let nextChapterIndex = originalChapters.length;
      const chapterSendIndices = new Map();
      for (let chapter of values.chaptersAll) {
        if (chapter.originalIndex !== undefined) {
          chapterSendIndices.set(chapter, chapter.originalIndex);
        } else {
          chapterSendIndices.set(chapter, nextChapterIndex++);
        }
      }

      // Prepare chapters with new positions and durations
      const chapters = await Promise.all(
        values.chaptersAll.map(async (chapter, chapterIndex) => {
          const videos = await Promise.all(
            chapter.videos.map(async (video, videoIndex) => {
              let videoDuration = video.duration || 0;
              try {
                // Get video duration if new or replaced videoFile is available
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
                videoDuration = video.duration || 0; // Fallback to existing or 0
              }

              return {
                videoIndex,
                title: video.title,
                duration: videoDuration,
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

      // Construct form data
      const formData = new FormData();

      formData.append(
        "data",
        JSON.stringify({ workoutData, chapters, deleteChapters, deleteVideos })
      );

      // Append Image
      if (
        values.thumbnail &&
        values.thumbnail[0] &&
        values.thumbnail[0].originFileObj
      ) {
        formData.append("thumbnail", values.thumbnail[0].originFileObj);
        // console.log("Ok Picture");
      }

      // Append Video
      if (
        values?.previewVideo &&
        values.previewVideo[0] &&
        values.previewVideo[0].originFileObj
      ) {
        formData.append("previewVideo", values.previewVideo[0].originFileObj);
        // console.log("Ok video");
      }

      // Append chapter/video files using send indices
      values.chaptersAll.forEach((chapter) => {
        const chIdx = chapterSendIndices.get(chapter);

        // Determine send indices for videos in this chapter
        const origVidLen =
          chapter.originalIndex !== undefined
            ? originalChapters[chapter.originalIndex].videos.length
            : 0;
        let nextVidIndex = origVidLen;
        const videoSendIndices = new Map();
        chapter.videos.forEach((video) => {
          if (video.originalVideoIndex !== undefined) {
            videoSendIndices.set(video, video.originalVideoIndex);
          } else {
            videoSendIndices.set(video, nextVidIndex++);
          }
        });

        chapter.videos.forEach((video) => {
          const vidIdx = videoSendIndices.get(video);
          if (
            video.thumbnail &&
            video.thumbnail[0] &&
            video.thumbnail[0].originFileObj
          ) {
            formData.append(
              `chapter_${chIdx}_video_${vidIdx}_thumbnail`,
              video.thumbnail[0].originFileObj
            );
          }
          if (
            video.videoFile &&
            video.videoFile[0] &&
            video.videoFile[0].originFileObj
          ) {
            formData.append(
              `chapter_${chIdx}_video_${vidIdx}_videoFile`,
              video.videoFile[0].originFileObj
            );
          }
        });
      });

      // Submit the form data
      const response = await workoutEdit({ id: data._id, data: formData });
      if (response.error) {
        toast.error("Failed to update workout", {
          id: toastId,
          duration: 2000,
        });
        setIsEdit(false);
      } else {
        toast.success("Workout updated successfully", {
          id: toastId,
          duration: 2000,
        });
        setIsEdit(false);
      }
    } catch (error) {
      toast.error("An error occurred while updating the workout", {
        id: toastId,
        duration: 2000,
      });
      console.log(error);
      setIsEdit(false);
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
              name="previewVideo"
              valuePropName="fileList"
              getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
              rules={[
                { required: true, message: "Please upload a preview video" },
              ]}
            >
              <Upload
                {...uploadCommonProps}
                accept="video/*"
                listType="picture"
              >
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
                          <span className="font-bold text-base">
                            Chapter name
                          </span>
                        }
                        name={[chapterField.name, "name"]}
                        rules={[
                          {
                            required: true,
                            message: "Please add a chapter title",
                          },
                        ]}
                      >
                        <Input
                          defaultValue={`Chapter ${chapterIndex + 1}`}
                          suffix={<CiEdit className="text-lg font-bold" />}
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
                                    listType="picture"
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
                                    listType="picture"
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
