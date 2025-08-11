import { UpCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal, Select, Upload } from 'antd';
import React from 'react';

const AddCategories = ({ addCompanyDispatcher, setAddCompanyDispatcher }) => {
  const [form] = Form.useForm();
  const uploadCommonProps = {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true },
  };
  const handleFrom = (value) => {
    console.log(value);
  };
  console.log(addCompanyDispatcher);

  return (
    <Modal
      title=""
      open={addCompanyDispatcher}
      onOk={() => setAddCompanyDispatcher(false)}
      onCancel={() => setAddCompanyDispatcher(false)}
      footer={null}
    >
      <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
        <h1 className="text-2xl font-black  text-center">Add Category</h1>
        <Form
          form={form}
          onFinish={handleFrom}
          layout="vertical"
          className="!text-white !w-[300px]"
        >
          <Form.Item
            label={<span className="font-semibold ">Category Name</span>}
            name="categoryName"
            rules={[{ required: true, message: "Please add a Category Name" }]}
          >
            <Input
              size="large"
              placeholder="Type Workout"
              className="rounded-md"
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold">Upload Workout Icon</span>}
            name="icon"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            rules={[{ required: true, message: "Please upload a icon" }]}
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

          <div className="text-center w-full">
            <button
              //   onClick={() => setAddCompanyDispatcher(false)}
              type="submit"
              className="text-black font-medium bg-main-color px-4 py-2 rounded w-full cursor-pointer"
            >
              Add Category
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default AddCategories;