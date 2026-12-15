import { useState } from "react";
import type { MenuNode } from "../../type/menu";

type Props = {
  menu: MenuNode;
  selectedId?: string;
  onSelect: (menu: MenuNode) => void; // 부모 컴포넌트(MainLayer)로 해당 메뉴객체를 전달
};

// 메뉴 한 줄. 하위 메뉴가 있으면 자기 자신을 다시 그림(재귀)
function MenuItem({ menu, selectedId, onSelect }: Props) {
  const [open, setOpen] = useState(false);
  const hasChildren = menu.children.length > 0; // 하위 메뉴가 있으면 true

  const handleClick = () => {
    if (hasChildren) setOpen(!open);
    onSelect(menu);
  };

  return (
    <li>
      <div
        className={`menu-item ${selectedId === menu.id ? "active" : ""}`}
        style={{ paddingLeft: menu.depth * 12 }}
        onClick={handleClick}
      >
        <span className="menu-arrow">
          {hasChildren ? (open ? ">" : "-") : ""}
        </span>
        {menu.name}
      </div>
      {hasChildren && open && (
        <ul className="menu-list">
          {menu.children.map((child) => (
            <MenuItem
              key={child.id}
              menu={child}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </li>
  );
}

export default MenuItem;
