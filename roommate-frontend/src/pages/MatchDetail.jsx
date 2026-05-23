import { useParams, useNavigate } from "react-router-dom";

export default function MatchDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h1>Match Detail {id}</h1>

      <button
        onClick={() => navigate(`/chat/${id}`)}
        className="bg-blue-500 text-white px-4 py-2 mt-4 rounded"
      >
        Chat 💬
      </button>
    </div>
  );
}