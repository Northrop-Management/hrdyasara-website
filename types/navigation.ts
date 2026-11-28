
export type NavItem = {
  label: string;
  href?: string;
  openInNewTab?: boolean;
  submenuSide?: "left" | "right";
  children?: NavItem[];
};
