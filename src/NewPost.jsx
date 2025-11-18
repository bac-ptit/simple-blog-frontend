import { useState } from "react";
import { useForm } from "react-hook-form";
import api from "./api";

export default function NewPost() {
  const [newPost, setNewPost] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await api.post("/api/post", data, {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });
      setNewPost("Post created successfully!");
    } catch (error) {
      console.error(error);
      setNewPost("Post creation failed!");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={{ padding: 10 }}>
        <span>Slug:</span>
        <br />
        <input type="text" {...register("slug", { required: true })} />
        {errors.slug && <div style={{ color: "red" }}>Slug is required</div>}

        <br />
        <span>Title:</span>
        <br />
        <input type="text" {...register("title", { required: true })} />
        {errors.title && <div style={{ color: "red" }}>Title is required</div>}

        <br />
        <span>Description:</span>
        <br />
        <input type="text" {...register("description", { required: true })} />
        {errors.description && (
          <div style={{ color: "red" }}>Description is required</div>
        )}

        <br />
        <br />
        <button type="submit">Add New</button>
        <p style={{ color: "green" }}>{newPost}</p>
      </div>
    </form>
  );
}
