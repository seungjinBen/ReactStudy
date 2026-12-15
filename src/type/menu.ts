// 백엔드 MenuTreeNode(record)와 같은 모양
export type MenuNode = {
  id: string;
  name: string;
  type: string; // FOLDER | LINK
  appId: string;
  menuGrpCd: string; // LEFT | TOP
  pgmId: string | null;
  iconClass: string | null;
  sortNo: number | null;
  used: boolean;
  orphan: boolean;
  depth: number;
  children: MenuNode[];
};
