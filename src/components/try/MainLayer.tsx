import type { MenuNode } from "../../type/menu";
import "../css/MainLayer.css";

type Props = {
  menu: MenuNode | null;
};

function MainLayer({ menu }: Props) {
  if (!menu) {
    return (
      <main className="main-layer">
        <p className="main-empty">왼쪽 메뉴 선택</p>
      </main>
    );
  }

  return (
    <main className="main-layer">
      <h1 className="main-title">{menu.name}</h1>
      <p className="main-pgm">pgm_id : {menu.pgmId ?? "없음"}</p>
      <table className="main-table">
        <tbody>
          <tr>
            <th>menu_id</th>
            <td>{menu.id}</td>
          </tr>
          <tr>
            <th>type</th>
            <td>{menu.type}</td>
          </tr>
          <tr>
            <th>depth</th>
            <td>{menu.depth}</td>
          </tr>
          <tr>
            <th>sort_no</th>
            <td>{menu.sortNo ?? "-"}</td>
          </tr>
        </tbody>
      </table>
    </main>
  );
}

export default MainLayer;
