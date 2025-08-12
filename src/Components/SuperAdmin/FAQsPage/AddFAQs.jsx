import { UpCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal, Select, Upload } from 'antd';
import React from 'react';

const AddFAQs = ({ addCompanyDispatcher, setAddCompanyDispatcher }) => {
  const [form] = Form.useForm();
  const uploadCommonProps = {
    beforeUpload: () => false, // prevent auto-upload
    maxCount: 1,
    showUploadList: { showRemoveIcon: true },
  };
  const handleFrom = (value) => {
    console.log(value);
  };

  return (
    <Modal
      title=""
      open={addCompanyDispatcher}
      onOk={() => setAddCompanyDispatcher(false)}
      onCancel={() => setAddCompanyDispatcher(false)}
      footer={null}
    >
      <div className="flex flex-col items-center justify-center gap-[22px] text-primary-text-color">
        <h1 className="text-2xl font-black  text-center">Add New FAQ</h1>
        <Form
          form={form}
          onFinish={handleFrom}
          layout="vertical"
          className="!text-white !w-[300px]"
        >
          <Form.Item
            label={<span className="font-semibold">Question</span>}
            name="question"
            rules={[{ required: true, message: "Please add a Question" }]}
          >
            <Input
              size="large"
              placeholder="Enter FAQ Question"
              className="rounded-md"
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold">Answer</span>}
            name="ans"
            rules={[{ required: true, message: "Please add a ans" }]}
          >
            <Input.TextArea
              rows={4}
              size="large"
              placeholder="Enter FAQ Answer"
              className="rounded-md"
            />
          </Form.Item>

          <div className="text-center w-full">
            <button
              //   onClick={() => setAddCompanyDispatcher(false)}
              type="submit"
              className="text-black font-medium bg-main-color px-4 py-2 rounded w-full cursor-pointer"
            >
              Add
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default AddFAQs;