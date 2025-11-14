import {
  createRouter,
  createWebHashHistory,
  type RouteRecordRaw,
} from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useConfigStore } from "@/stores/config";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/public/landing",
    component: () => import("@/layouts/public-layout/PublicDefaultLayout.vue"),
    children: [
      {
        path: "/public/landing",
        name: "public-landing",
        component: () => import("@/views/public/Landing.vue"),
        meta: {
          pageTitle: "Landing Page",
          breadcrumbs: ["Landing Page"],
        },
      },
      {
        path: "/public/paket-lelang",
        name: "public-paket-lelang",
        component: () => import("@/views/public/PaketLelang.vue"),
        meta: {
          pageTitle: "Paket Lelang",
          breadcrumbs: ["Layout"],
        },
      },
      {
        path: "/public/reklame-list",
        name: "reklame-list",
        component: () => import("@/views/public/content/PaketReklameListPublic.vue"),
        meta: {
          pageTitle: "Paket Reklame",
          breadcrumbs: ["Paket Reklame"],
        },
      },
      {
        path: "public/paket-reklame/show/:id",
        name: "paket-reklame-show-public",
        component: () => import("@/views/public/content/PaketReklameShowPublic.vue"),
        meta: {
          pageTitle: "Detail Paket Reklame",
          breadcrumbs: ["Paket Reklame"],
        },
      },
      {
        path: "/public/kontak-kami",
        name: "public-kontak-kami",
        component: () => import("@/views/public/KontakKami.vue"),
        meta: {
          pageTitle: "Kontak Kami",
          breadcrumbs: ["Layout"],
        },
      },
    ],
  },
  {
    path: "/",
    redirect: "/dashboard",
    component: () => import("@/layouts/main-layout/MainLayout.vue"),
    meta: {
      middleware: "auth",
    },
    children: [
      {
        path: "/homepage",
        name: "homepage",
        component: () => import("@/views/mitra/home/HomePage.vue"),
        meta: {
          pageTitle: "HomePage",
          breadcrumbs: ["HomePage"],
        },
      },
      {
        path: "/reklame-list/:payload",
        name: "reklame",
        component: () => import("@/views/mitra/paket-reklame/PaketReklameList.vue"),
        meta: {
          pageTitle: "Paket Reklame",
          breadcrumbs: ["Paket Reklame"],
        },
      },
      {
        path: "/my-reklame",
        name: "My Reklame",
        component: () => import("@/views/mitra/my-reklame/myReklamePaket.vue"),
        meta: {
          pageTitle: "Timeline Saya",
          breadcrumbs: ["Monitoring","Timeline Saya"],
        },
      },
      {
        path: "/pengembalian-dana",
        name: "Pengembalian Dana",
        component: () => import("@/views/mitra/pengembalian-dana/PengembalianDana.vue"),
        meta: {
          pageTitle: "Pengembalian Dana",
          breadcrumbs: ["Monitoring","Pengembalian Dana"],
        },
      },
      {
        path: "/reklame-saya",
        name: "Reklame Saya",
        component: () => import("@/views/mitra/katalog-saya/katalogSaya.vue"),
        meta: {
          pageTitle: "Reklame Saya",
          breadcrumbs: ["Monitoring","Reklame Saya"],
        },
      },
      {
        path: "/profile-mitra",
        name: "profile-mitra",
        component: () => import("@/views/mitra/profile/ProfileMitra.vue"),
        meta: {
          pageTitle: "Profile",
          breadcrumbs: ["Profile","Mitra"],
        },
        children: [
          {
            path: "myReklame",
            name: "profile-myReklame",
            component: () =>
              import("@/views/mitra/profile/MyReklame.vue"),
            meta: {
              pageTitle: "Reklame Saya",
            },
          },
          {
            path: "myDokumen",
            name: "profile-myDokumen",
            component: () =>
              import("@/views/mitra/profile/MyDokumen.vue"),
            meta: {
              pageTitle: "Dokumen Saya",
            },
          },
        ]
      },
      {
        path: "/mitra-profile/password-reset",
        name: "password-reset-mitra",
        component: () =>
          import("@/views/mitra/profile/PasswordReset.vue"),
        meta: {
          pageTitle: "Profile",
          breadcrumbs: ["Profile","Mitra","Password Reset"],
        },
      },
      {
        path: "/paket-reklame/show/:id",
        name: "paket-reklame-show",
        component: () => import("@/views/mitra/detail-paket/PaketReklameShow.vue"),
        meta: {
          pageTitle: "Detail Paket Reklame",
          breadcrumbs: ["Paket Reklame"],
        },
      },
      // {
      //   path: "/paket-reklame/show/:id",
      //   name: "paket-reklame-show",
      //   component: () => import("@/views/mitra/paket-reklame/PaketReklameShow.vue"),
      //   meta: {
      //     pageTitle: "Detail Paket Reklame",
      //     breadcrumbs: ["Paket Reklame"],
      //   },
      // },
      {
        path: "/dashboard",
        name: "dashboard",
        component: () => import("@/views/Dashboard.vue"),
        meta: {
          pageTitle: "Dashboard",
          breadcrumbs: ["Dashboards"],
        },
      },
      {
        path: "/builder",
        name: "builder",
        component: () => import("@/views/LayoutBuilder.vue"),
        meta: {
          pageTitle: "Layout Builder",
          breadcrumbs: ["Layout"],
        },
      },
    ],
  },
  {
    path: "/",
    component: () => import("@/layouts/AuthLayout.vue"),
    children: [
      {
        path: "/sign-in",
        name: "sign-in",
        component: () =>
          import("@/views/public/authentication/basic-flow/SignIn.vue"),
        meta: {
          pageTitle: "Sign In",
        },
      },
      {
        path: "/sign-up",
        name: "sign-up",
        component: () =>
          import("@/views/public/authentication/basic-flow/SignUp.vue"),
        meta: {
          pageTitle: "Sign Up",
        },
      },
      {
        path: "/password-reset",
        name: "password-reset",
        component: () =>
          import("@/views/public/authentication/basic-flow/PasswordReset.vue"),
        meta: {
          pageTitle: "Password reset",
        },
      },
      {
        path: "/password-confirm/:id/:token",
        name: "password-confirm",
        component: () =>
          import("@/views/public/authentication/basic-flow/PasswordConfirm.vue"),
        meta: {
          pageTitle: "Password Confirm",
        },
      },
      {
        path: "/verifikasi-email",
        name: "verifikasi-email",
        component: () =>
          import("@/views/public/authentication/basic-flow/VerifikasiEmail.vue"),
        meta: {
          pageTitle: "Verified Email",
        },
      },
    ],
  },
  {
    path: "/multi-step-sign-up",
    name: "multi-step-sign-up",
    component: () =>
      import("@/views/crafted/authentication/MultiStepSignUp.vue"),
    meta: {
      pageTitle: "Multi-step Sign up",
    },
  },
  {
    path: "/",
    component: () => import("@/layouts/SystemLayout.vue"),
    children: [
      {
        // the 404 route, when none of the above matches
        path: "/404",
        name: "404",
        component: () => import("@/views/crafted/authentication/Error404.vue"),
        meta: {
          pageTitle: "Error 404",
        },
      },
      {
        path: "/500",
        name: "500",
        component: () => import("@/views/crafted/authentication/Error500.vue"),
        meta: {
          pageTitle: "Error 500",
        },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach(async(to, from, next) => {
  const authStore = useAuthStore();
  const configStore = useConfigStore();

  // current page view title
  document.title = `${to.meta.pageTitle} - ${import.meta.env.VITE_APP_NAME}`;

  // reset config to initial state
  configStore.resetLayoutConfig();

  // verify auth token before each page change
  await authStore.verifyAuth();

  // before page access check if page requires authentication
  if (to.meta.middleware == "auth") {
    if (authStore.isAuthenticated) {
      next();
    } else {
      // next();
      next({ name: "sign-in" });
    }
    // next()
  } else {
    next();
  }

  // Scroll page to top on every route change
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
});

export default router;
