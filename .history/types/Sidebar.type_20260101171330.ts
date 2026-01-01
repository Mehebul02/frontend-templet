export type TUserPath = {
  name: string;
  path?: string;
    icon?: React.ComponentType;
  children?: TUserPath[];
};

export type TSidebarItem = {
  key: string;
  ic
  label: React.ReactNode;
  children?: TSidebarItem[];
};
