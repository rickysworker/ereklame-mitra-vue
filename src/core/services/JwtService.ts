const ID_TOKEN_KEY = "id_token_mitra" as string;
const Data_user = "data_user" as any;

/**
 * @description get token form localStorage
 */
export const getToken = (): string | null => {
  return window.localStorage.getItem(ID_TOKEN_KEY);
};
export const getDataUser = (): any | null => {
  return window.localStorage.getItem(Data_user);
};

/**
 * @description save token into localStorage
 * @param token: string
 */
export const saveToken = (token: string): void => {
  window.localStorage.setItem(ID_TOKEN_KEY, token);
};

export const SaveDataUSer = (data: any): void => {
  window.localStorage.setItem(Data_user, JSON.stringify(data));
};

/**
 * @description remove token form localStorage
 */
export const destroyToken = (): void => {
  window.localStorage.removeItem(ID_TOKEN_KEY);
  window.localStorage.removeItem(Data_user);
};

export default { getToken, saveToken, destroyToken , getDataUser, SaveDataUSer};
