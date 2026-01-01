export type TUserPath = {
  name: string;
  path?: string;
  
  children?: TUserPath[];
};

export type TSidebarItem = {
  key: string;
  label: React.ReactNode;
  children?: TSidebarItem[];
};
