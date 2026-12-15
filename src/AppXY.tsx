import React, { useState } from "react";

export default function AppXY() {
  const [person, SetPerson] = useState({
    name: "엘리",
    title: "개발자",
    mentor: {
      name: "밥",
      title: "시니어 개발자",
    },
  });
  return (
    <div>
      <span className="font-bold">
        {person.name}는 {person.title}
      </span>
      <p></p>
      <span>
        엘리의 멘토는 {person.mentor.name}({person.mentor.title})
      </span>
      <p></p>
      <button
        className="border-2 border-black rounded-md p-1"
        onClick={() => {
          const name = prompt("바꿀 멘토의 이름?");
          if (name) {
            SetPerson({
              ...person,
              mentor: {
                ...person.mentor,
                name: name,
              },
            });
          }
        }}
      >
        멘토 이름 바꾸기
      </button>
    </div>
  );
}
