import { ref } from "vue";
import { defineStore } from "pinia";
import ApiService from "@/core/services/ApiService";
import JwtService from "@/core/services/JwtService";
import Swal from "sweetalert2";

export interface User {
  name: string;
  surname: string;
  npwp: string;
  email: string;
  password: string;
  api_token: string;
  data: string;
}

export const useAuthStore = defineStore("auth", () => {
  const errors = ref({});
  const user = ref<User>({} as User);
  const isAuthenticated = ref(!!JwtService.getToken());

  function setAuth(authUser: User) {
    isAuthenticated.value = true;
    user.value = authUser;
    errors.value = {};
    // console.log(user.value.api_token)
    JwtService.saveToken(user.value.api_token);
    JwtService.SaveDataUSer(user.value.data);
  }

  function setError(error: any) {
    errors.value = { ...error };
  }

  function purgeAuth() {
    isAuthenticated.value = false;
    user.value = {} as User;
    errors.value = [];
    JwtService.destroyToken();
  }

  function login(credentials: User) {
    return ApiService.post("login", credentials)
      .then(({ data }) => {
        setAuth(data);
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function logout() {
    purgeAuth();
  }

  function register(credentials: User) {
    return ApiService.post("register", credentials)
      .then(({ data }) => {
        setAuth(data);
      })
      .catch(({ response }) => {
        setError(response.data.errors);
      });
  }

  function forgotPassword(authUser: User) {
    user.value = authUser;
    return ApiService.post("auth/mitra/forgot_password", user.value)
      .then(() => {
        setError({});
        Swal.fire({
          text: "Anda berhasil mengirim email ke " + user.value.email,
          icon: "success",
          buttonsStyling: false,
          confirmButtonText: "Ok, got it!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semibold btn-light-primary",
          },
        });
      })
      .catch(({ response }) => {
        Swal.fire({
          text: 'Koneksi Error',
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Coba Lagi!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semibold btn-light-danger",
          },
        });
        setError(response.data.errors);
      });
  }

  async function verifyAuth() {
    if (JwtService.getToken()) {
      ApiService.setHeader();
      await ApiService.post("auth/mitra/verify-token", { api_token: JwtService.getToken() })
        .then(({ data }) => {
          JwtService.saveToken(data.data.api_token);
          JwtService.SaveDataUSer(data.data);
        })
        .catch(({ response }) => {
          setError(response.data.errors);
          purgeAuth();
        });
    } else {
      purgeAuth();
    }
  }

  return {
    errors,
    user,
    isAuthenticated,
    setAuth,
    login,
    logout,
    register,
    forgotPassword,
    verifyAuth,
  };
});
