import { useMemo } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Upload,
  Button,
  Divider,
  message,
  Tooltip,
} from "antd";
import { UpCircleOutlined, UploadOutlined } from "@ant-design/icons";
import { BiTrash, BiUpload } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";
// import type { UploadProps } from "antd";


const AddWorkOut = ({ addCompanyDispatcher, setAddCompanyDispatcher }) => {
  const [form] = Form.useForm()

  const initialValues = useMemo(
    () => ({
      chapters: [
        {
          videos: [
            {
              title: "",
            },
          ],
        },
      ],
    }),
    [],
  )

  const uploadCommonProps= {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true },
  }

  const handleFinish = async (values) => {
 console.log(values);
 
  }

  return (
    <div>
      <Modal
        title={
          <div className="text-xl md:text-2xl font-extrabold text-[#111]">
            Add Workout Video
          </div>
        }
        open={addCompanyDispatcher}
        onCancel={() => setAddCompanyDispatcher(false)}
        footer={null}
        width={500}
        destroyOnClose
        maskClosable={false}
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
              name="workoutTitle"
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
                rules={[
                  { required: true, message: "Please upload a thumbnail" },
                ]}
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
                name="preview"
                valuePropName="fileList"
                getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
                rules={[{ required: true, message: "Please upload a preview" }]}
              >
                <Upload {...uploadCommonProps} accept="video/*,image/*">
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
                rules={[
                  { required: true, message: "Please choose a user type" },
                ]}
              >
                <Select
                  size="large"
                  placeholder="Add user type"
                  options={[
                    { label: "Beginner", value: "beginner" },
                    { label: "Intermediate", value: "intermediate" },
                    { label: "Advanced", value: "advanced" },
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
                    { label: "Level 1", value: "l1" },
                    { label: "Level 2", value: "l2" },
                    { label: "Level 3", value: "l3" },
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
                    { label: "Kids", value: "kids" },
                    { label: "Teens", value: "teens" },
                    { label: "Adults", value: "adults" },
                  ]}
                />
              </Form.Item>

              <Form.Item
                label={<span className="font-semibold">Goals</span>}
                name="goals"
                rules={[{ required: true, message: "Please choose a goal" }]}
              >
                <Select
                  size="large"
                  placeholder="Add goals"
                  options={[
                    { label: "Improve Skills", value: "improve_skills" },
                    { label: "Build Endurance", value: "endurance" },
                    { label: "Lose Weight", value: "lose_weight" },
                    { label: "Strength Training", value: "strength" },
                  ]}
                />
              </Form.Item>
         

            <Divider />

            <Form.List name="chapters">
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
              <Button onClick={() => setAddCompanyDispatcher(false)} danger size="large">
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
