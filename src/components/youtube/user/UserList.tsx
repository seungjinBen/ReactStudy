import { getUsers } from "../api/users";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "../context/UserContext";
import { createPortal } from "react-dom";

type Props = { onClose: () => void };

export default function UserList({ onClose }: Props) {
  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
  const { login } = useUser();

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="p-8 bg-white rounded-2xl"
      >
        {isLoading ? (
          <p>불러오는 중...</p>
        ) : (
          <ul className="flex gap-6">
            {users?.map((u) => (
              <li key={u.id}>
                <button
                  onClick={() => {
                    login(u);
                    onClose();
                  }}
                  className="flex flex-col items-center gap-2 group"
                >
                  <span className="flex items-center justify-center w-20 h-20 text-4xl bg-gray-100 rounded-xl group-hover:ring-4 ring-blue-400">
                    {u.avatar}
                  </span>
                  <span className="text-sm">{u.name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>,
    document.body,
  );
}
