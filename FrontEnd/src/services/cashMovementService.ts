import type {
  ICashMovement,
  ICreateCashMovement,
} from "../interfaces/CashMovements.ts";

import { api } from "./api.ts";
import { cachedGet } from "./requestCache.ts";

                                 
                      
                                 

export const getCashMovementsAPI = async (): Promise<ICashMovement[]> => {
  const response = await cachedGet<ICashMovement[]>(api, "/cashMovement/");

  return response.data;
};

                                 
                   
                                 

export const createCashMovementAPI = async (
  data: ICreateCashMovement,
): Promise<ICashMovement> => {
  const response = await api.post("/cashMovement/", data);

  return response.data;
};

export const updateCashMovementAPI = async (id: string, data: Partial<ICreateCashMovement>): Promise<ICashMovement> => {
  const response = await api.put(`/cashMovement/${id}`, data);
  return response.data;
};

export const deleteCashMovementAPI = async (id: string): Promise<void> => {
  await api.delete(`/cashMovement/${id}`);
};
