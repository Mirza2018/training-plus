import { UpCircleOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Select, Upload } from "antd";
import React from "react";
import { useFandqAddMutation } from "../../../redux/api/adminApi";
import { toast } from "sonner";

const AddFAQs = ({ addCompanyDispatcher, setAddCompanyDispatcher }) => {
  const [addFanq] = useFandqAddMutation();
  const [form] = Form.useForm();

  const handleFrom = async (values) => { 
    const toastId = toast.loading("New FAQ is adding...");

    try {
      const res = await addFanq([values]).unwrap();
      console.log(res);
      toast.success("FAQ Added successfully", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setAddCompanyDispatcher(false);
    } catch (error) {
      toast.error("There is some problem , please try letter", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setAddCompanyDispatcher(false);
    }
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
            name="answer"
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
