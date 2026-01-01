export type TUserPath = {
  name: string;
  path?: string;
    icon?: React.ComponentType;
  children?: TUserPath[];
};

export type TSidebarItem = {
  key: string;

  label: React.ReactNode;
  children?: TSidebarItem[];
};
