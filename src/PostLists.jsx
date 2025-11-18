import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "./api";

export default function PostLists() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const response = await api.get("/api/posts");
      setData(response.data);
    }
    fetchData();
  }, []);

  return (
    <ul>
      {data.map((d) => (
        <li key={d.slug}>
          <Link to={`/posts/${d.slug}`}>
            <h3>{d.title}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}
