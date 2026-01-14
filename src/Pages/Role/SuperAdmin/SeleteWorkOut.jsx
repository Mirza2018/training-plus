import { Button, Divider, Form, Modal, Select } from "antd";
import { useState } from "react";
import AddWorkOut from "./AddWorkOut";
import { useCategoryListQuery } from "../../../redux/api/adminApi";
import { getImageUrl } from "../../../redux/getBaseUrl";
import { getImage } from "../../../redux/lib/getImage";
// import type { UploadProps } from "antd";

const SeleteWorkOut = ({ addCompanyDispatcher, setAddCompanyDispatcher }) => {
  const { data } = useCategoryListQuery();
  const [form] = Form.useForm();

  const [addVideo, setAddVideo] = useState(false);
  const [categoryId, setCategoryId] = useState(null);

  const transformedOptions = data?.data?.attributes?.category?.map(
    (category) => ({
      label: (
        <div className="flex items-center gap-3">
          <img
            src={getImage(category?.image)} // update this key to match your data
            // alt={candidate.name}
            className="w-8 h-8 object-contain"
          />
          <span className="text-xl capitalize">{category.name}</span>
        </div>
      ),
      value: category._id,
    })
  );
  const handleNextModal = (value) => {
    setAddVideo(true);
    setCategoryId(value);
  };

  const handleFinish = async (values) => {
    console.log(values);

    form.resetFields();
    setAddCompanyDispatcher(false);
    handleNextModal(values);
  };

  return (
    <div>
      <Modal
        key={addCompanyDispatcher}
        title={
          <div className="text-xl md:text-2xl font-extrabold text-[#111] text-center">
            Add Sport
          </div>
        }
        open={addCompanyDispatcher}
        onCancel={() => setAddCompanyDispatcher(false)}
        onOk={() => setAddCompanyDispatcher(false)}
        footer={null}
        width={500}
      >
        <div className="max-h-[80vh] overflow-y-auto p-5 md:p-8 bg-white">
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
            className="mx-auto w-full max-w-3xl"
          >
            <Form.Item
              label={<span className="font-semibold">Select Sport</span>}
              name="id"
              rules={[{ required: true, message: "Please select a sport" }]}
            >
              <Select
                size="large"
                placeholder="Select Sport"
                options={transformedOptions}
              />
            </Form.Item>

            <Divider />

            {/* <div className="flex items-center justify-end gap-3"> */}
            {/* <Button
                onClick={() => setAddCompanyDispatcher(false)}
                danger
                size="large"
              >
                Cancel
              </Button>
              <Button
                type="primary"
                size="large"
                className="!bg-amber-500 hover:!bg-amber-600"
                onClick={() => form.submit()}
              >
                Add
              </Button> */}

            <button
              onClick={() => form.submit()}
              className="bg-main-color text-black text-base font-bold flex items-center justify-center px-3 rounded-2xl cursor-pointer py-2 w-full"
            >
              Add Workout
            </button>
            {/* </div> */}
          </Form>
        </div>
      </Modal>

      <AddWorkOut
        setAddVideo={setAddVideo}
        addVideo={addVideo}
        categoryId={categoryId}
        setCategoryId={setCategoryId}
      />
    </div>
  );
};

export default SeleteWorkOut;
