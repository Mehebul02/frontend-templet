export type TUserPath = {
  name: string;
  path?: string;
    icon?: React.ComponentType;
  children?: TUserPath[];
};

export type TSidebarItem = {
  key: string;
  icon: React.ComponentType | undefined;
  label: React.ReactNode;
  children?: TSidebarItem[];
};
