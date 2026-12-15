import { useEffect } from "react";
import { getUsers } from "./api/users";
import { useVideos } from "./hooks/useVideo";
import { useNavigate, useParams } from "react-router-dom";

export default function ItemList() {
  useEffect(() => {
    getUsers().then(console.log).catch(console.error);
  }, []);
  const { keyword } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useVideos(keyword);

  if (isLoading) return <p>로딩 중...</p>;
  if (isError) return <p>에러</p>;

  return (
    <div className="px-6 py-6">
      {keyword && (
        <h2 className="mb-4 text-lg font-bold">"{keyword}" 검색 결과</h2>
      )}
      <ul className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data?.map((video) => (
          <li
            key={video.id}
            onClick={() => navigate(`/watch/${video.id}`)}
            className="flex flex-col gap-3 cursor-pointer group"
          >
            <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
              className="w-full object-cover rounded-xl transition group-hover:rounded-none"
            />
            <div>
              <h3 className="font-semibold line-clamp-2">
                {video.snippet.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {video.snippet.channelId}
              </p>
              <p className="text-sm text-gray-500 line-clamp-1">
                {video.snippet.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
