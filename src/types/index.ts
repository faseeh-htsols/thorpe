type NavLink = {
  name: string;
  link: string;
};

type SubItem = {
  title: string; // Title for mega dropdown sections
  link?: string;
  navLinks: NavLink[]; // Links within a section
};

type SimpleSubItem = {
  name: string; // Name of a simple dropdown link
  link: string; // Link for the dropdown item
};

// Define the union type for a navigation item
interface INavItemBase {
  name: string; // All navigation items must have a name
  link?: string; // Optional for dropdowns
}

interface IMegaDropdownItem extends INavItemBase {
  dropdownType: "mega"; // Dropdown type (mega)
  link?: string;
  subItems: SubItem[]; // Mega dropdown sections
}

interface ISimpleDropdownItem extends INavItemBase {
  dropdownType: "simple"; // Dropdown type (simple)
  link?: string;
  subItems: SimpleSubItem[]; // Simple dropdown links
}

interface IRegularNavItem extends INavItemBase {
  link: string; // Regular navigation items must have a link
  dropdownType?: undefined; // No dropdown type
}

// Union of all navigation item types
export type INavItem =
  | IMegaDropdownItem
  | ISimpleDropdownItem
  | IRegularNavItem;

// Breadcrumb item type for banner
export interface BreadcrumbItem {
  name: string;
  link?: string;
}

// Banner data type
export interface BannerDataType {
  backgroundImage: string;
  title: string;
  description?: string;
  tagline?: string;
  buttonText?: string;
  buttonLink?: string;
  phoneNumber?: string;
  phoneLink?: string;
  breadcrumbs?: BreadcrumbItem[];
}

// Banner data dictionary type
export interface BannerDataDictionary {
  [key: string]: BannerDataType;
}
