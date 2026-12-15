import MenuItem from "./MenuItem";
import type { MenuNode } from "../../type/menu";
import "../css/SideMenu.css";
import SkeletonText from "@/components/ui/skeleton";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

type Props = {
  menuList: MenuNode[];
  selectedId?: string;
  onSelect: (menu: MenuNode) => void;
  isLoading: boolean;
  error: string;
};

function SideMenu() {
  const fetchMenus = async (): Promise<MenuNode[]> => {
    const { data } = await axios.get<MenuNode[]>("/api/menus/portal2");
    return Array.isArray(data) ? data : [];
  };

  function findMenuByPgmId(menus: MenuNode[], pgmId?: string): MenuNode | null {
    if (!pgmId) return null;
    for (const menu of menus) {
      if (menu.pgmId === pgmId) {
        return menu;
      }
      const found = findMenuByPgmId(menu.children, pgmId);
      if (found) {
        return found;
      }
    }
    return null;
  }
  const navigate = useNavigate();
  const { pgmId } = useParams<{ pgmId?: string }>(); // URL에서 pgmId 추출
  // data를 menuList로 이름변경 및 기본값([]) 할당
  const {
    data: menuList = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["menus", "portal2"],
    queryFn: fetchMenus,
    initialData: [],
  });

  const selectedMenu = findMenuByPgmId(menuList, pgmId);

  const handleSelectMenu = (menu: MenuNode) => {
    if (menu.pgmId) {
      navigate(`${menu.pgmId}`);
    }
  };
  return (
    <aside className="side-menu">
      <h2 className="side-title">PORTAL-V2</h2>
      {isLoading ? (
        <SkeletonText />
      ) : error ? (
        <p className="side-error"></p>
      ) : (
        <ul className="menu-list">
          {menuList.map((menu) => (
            <MenuItem
              key={menu.id}
              menu={menu}
              selectedId={selectedMenu?.id}
              onSelect={handleSelectMenu}
            />
          ))}
        </ul>
      )}
    </aside>
  );
}

export default SideMenu;
