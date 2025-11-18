import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "./api";

export default function Post() {
  const { slug } = useParams();

  // Trạng thái khởi tạo là 'undefined' (Đang tải)
  const [post, setPost] = useState(undefined);

  useEffect(() => {
    async function fetchData() {
      try {
        console.log(`${slug}`);

        // Gọi API sử dụng slug lấy từ URL params
        const response = await api.get(`/api/post/${slug}`);
        

        if (response.status === 404) {
          setPost(null); // Đặt là null nếu bài viết không tồn tại (404)
          return;
        }

        
        setPost(response.data); // Đặt dữ liệu bài viết nếu thành công
      } catch (error) {
        // Lỗi kết nối, CORS, hoặc lỗi fetch khác
        console.error("Error fetching post:", error);
        setPost(null); // Đặt là null nếu có lỗi xảy ra
      }
    }
    fetchData();
  }, [slug]); // Dependency array: chạy lại khi slug thay đổi

  // --- Logic Hiển thị ---

  // Trạng thái 1: Đang tải
  if (post === undefined) {
    return <p>Loading...</p>;
  }

  // Trạng thái 2: Lỗi (404 hoặc fetch error)
  if (post === null) {
    return <p>The post you’re looking for doesn’t exist.</p>;
  }

  // Trạng thái 3: Thành công
  const { title, description } = post;

  return (
    <div style={{ padding: 10 }}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
