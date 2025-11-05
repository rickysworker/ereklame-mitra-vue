import { getAssetPath } from "@/core/helpers/assets";

export interface MenuItem {
  heading?: string;
  sectionTitle?: string;
  routeGroup?:string;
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
        sectionTitle: "Monitoring",
        svgIcon: getAssetPath("media/icons/duotune/electronics/elc004.svg"),
        route: "/",
        pages: [
          {
            heading: "Reklame Saya",
            route: "/reklame-saya",
            svgIcon: getAssetPath("media/icons/duotune/finance/fin006.svg"),
          },
          {
            heading: "Timeline Saya",
            route: "/my-reklame?cfgMenu=verif-dok-persyaratan",
            svgIcon: getAssetPath("media/icons/duotune/finance/fin001.svg"),
          },
          {
            heading: "Anwijzing",
            route: "/my-reklame?cfgMenu=verif-dok-persyaratan",
            svgIcon: getAssetPath("media/icons/duotune/technology/teh008.svg"),
          },
          {
            heading: "Peninjauan Existing",
            route: "/my-reklame?cfgMenu=verif-dok-persyaratan",
            svgIcon: getAssetPath("media/icons/duotune/technology/teh009.svg"),
          },
          {
            heading: "Pengembalian Dana",
            route: "/pengembalian-dana",
            svgIcon: getAssetPath("media/icons/duotune/finance/fin008.svg"),
            // routeGroup: "/main/paket-reklame-actions/",
          },
        ],
      },
     
    ],
  },
];

export default MainMenuConfig;
