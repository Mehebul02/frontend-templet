export type TUserPath = {
  name: string;
  path?: string;
    icon?: React.ComponentType;
  children?: TUserPath[];
};

export type TSidebarItem = {
  key: string;
  icon:
  label: React.ReactNode;
  children?: TSidebarItem[];
};
