import React, { useState } from "react";

type Props = {
  total: number;
  onClick: () => void; // 추가: 인자 없이 호출하고 반환값이 없는 함수
};

export default function Counter({ total, onClick }: Props) {
  const [num, setNum] = useState(0);
  return (
    <div>
      <p>
        {num}
        <span>/ {total}</span>
      </p>
      <button
        onClick={() => {
          setNum((prev) => prev + 1);
          onClick();
        }}
      >
        버튼
      </button>
    </div>
  );
}
