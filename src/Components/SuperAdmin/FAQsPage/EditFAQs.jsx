import { UpCircleOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Select, Upload } from "antd";
import React, { useEffect, useMemo } from "react";
import {
  useFandqAddMutation,
  useFandqEditMutation,
} from "../../../redux/api/adminApi";
import { toast } from "sonner";

const EditFAQs = ({
  isCustomerModalOpen,
  setIsCustomerModalOpen,
  costomerData,
}) => {
  const [editFanq] = useFandqEditMutation();
  const [form] = Form.useForm();

  const initialvalus = useMemo(() => {
    return {
      question: costomerData.question,
      answer: costomerData.answer,
    };
  }, [costomerData]);
  useEffect(() => {
    if (costomerData) {
      form.setFieldsValue(initialvalus);
    }
  }, [costomerData, form, initialvalus]);

  const handleFrom = async (values) => {
    const toastId = toast.loading("FAQ is Editing...");

    try {
      const res = await editFanq({
        data: values,
        id: costomerData?._id,
      }).unwrap();
      console.log(res);
      toast.success("FAQ Edited successfully", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setIsCustomerModalOpen(false);
    } catch (error) {
      toast.error("There is some problem , please try letter", {
        id: toastId,
        duration: 2000,
      });
      form.resetFields();
      setIsCustomerModalOpen(false);
    }
  };

  return (
    <Modal
      title=""
      open={isCustomerModalOpen}
      onOk={() => setIsCustomerModalOpen(false)}
      onCancel={() => setIsCustomerModalOpen(false)}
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
              //   onClick={() => setIsCustomerModalOpen(false)}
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

export default EditFAQs;
