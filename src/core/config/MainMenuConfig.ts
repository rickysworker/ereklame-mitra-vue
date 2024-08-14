import { getAssetPath } from "@/core/helpers/assets";

export interface MenuItem {
  heading?: string;
  sectionTitle?: string;
  route?: string;
  pages?: Array<MenuItem>;
  svgIcon?: string;
  fontIcon?: string;
  sub?: Array<MenuItem>;
}

const MainMenuConfig: Array<MenuItem> = [
  {
    pages: [
      {
        heading: "HomePage",
        route: "/homepage",
        svgIcon: getAssetPath("media/icons/duotune/general/gen001.svg"),
        fontIcon: "bi-app-indicator",
      },
      {
        heading: "Paket Reklame",
        route: "/reklame-list",
        svgIcon: getAssetPath("media/icons/duotune/general/gen017.svg"),
        fontIcon: "bi-app-indicator",
      },
      {
        heading: "Timeline Saya",
        route: "/my-reklame?cfgMenu=verif-dok-persyaratan",
        svgIcon: getAssetPath("media/icons/duotune/general/gen022.svg"),
        fontIcon: "bi-app-indicator",
      },
    ],
  },
];

export default MainMenuConfig;
