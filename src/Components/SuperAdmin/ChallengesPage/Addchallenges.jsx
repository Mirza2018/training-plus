import { UpCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, Modal, Select, Upload } from 'antd';
import React from 'react';

const Addchallenges = ({addCompanyDispatcher, setAddCompanyDispatcher}) => {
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
        <h1 className="text-2xl font-black  text-center">Add Challanges</h1>
        <Form
          form={form}
          onFinish={handleFrom}
          layout="vertical"
          className="!text-white !w-[300px]"
        >
          <Form.Item
            label={<span className="font-semibold ">Challenge Name</span>}
            name="challengeName"
            rules={[{ required: true, message: "Please add a Challenge Name" }]}
          >
            <Input
              size="large"
              placeholder="Challenge Name"
              className="rounded-md"
            />
          </Form.Item>
          <Form.Item
            label={<span className="font-semibold">Challenge Details</span>}
            name="details"
            rules={[{ required: true, message: "Please add a details" }]}
          >
            <Input.TextArea
              rows={4}
              size="large"
              placeholder="Challenge Details"
              className="rounded-md"
            />
          </Form.Item>
          <Form.Item
            label={
              <span className="font-semibold">Upload Challenge Badge</span>
            }
            name="badge"
            valuePropName="fileList"
            getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
            rules={[{ required: true, message: "Please upload a badge" }]}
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
            label={<span className="font-semibold">Condition</span>}
            name="condition"
            rules={[{ required: true, message: "Please select a Condition" }]}
          >
            <Select
              size="large"
              placeholder="Select Condition"
              options={[
                { label: "complete Run", value: "Complete Run" },
                { label: "Share", value: "Share" },
                { label: "Watch Videos", value: "Watch Videos" },
                { label: "Log in", value: "Log in" },
              ]}
            />
          </Form.Item>
          <Form.Item
            label={<span className="font-semibold">Select Sports</span>}
            name="sports"
            rules={[{ required: true, message: "Please select a Sports" }]}
          >
            <Select
              size="large"
              placeholder="Select Sports"
              options={[
                { label: "soccer", value: "soccer" },
                { label: "basketball", value: "basketball" },
                { label: "running", value: "running" },
                { label: "yoga", value: "yoga" },
                { label: "swimming", value: "swimming" },
                { label: "weight lifting", value: "weight lifting" },
              ]}
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold ">Count</span>}
            name="count"
            rules={[{ required: true, message: "Please add a Count" }]}
          >
            <Input
              size="large"
              placeholder="Set Count"
              className="rounded-md"
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold ">Days</span>}
            name="days"
            rules={[{ required: true, message: "Please add a Days" }]}
          >
            <Input size="large" placeholder="Set Days" className="rounded-md" />
          </Form.Item>

          <Form.Item
            label={<span className="font-semibold ">Point</span>}
            name="point"
            rules={[{ required: true, message: "Please add a Point" }]}
          >
            <Input
              size="large"
              placeholder="Add Point"
              className="rounded-md"
            />
          </Form.Item>

          <div className="text-center w-full">
            <button
            //   onClick={() => setAddCompanyDispatcher(false)}
              type="submit"
              className="text-black font-medium bg-main-color px-4 py-2 rounded w-full cursor-pointer"
            >
              Add Challenge
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default Addchallenges;