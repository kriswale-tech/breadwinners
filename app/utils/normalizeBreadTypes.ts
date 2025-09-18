import type { BreadType } from "~/types/breadTypes";

export function normalizeBreadTypes(data: any[]): BreadType[] {
  return data.map((bread) => ({
    ...bread,
    options: bread.options?.map((opt: any) => ({
      ...opt,
      _id: opt._key, // 🔑 replace _key with _id
    })),
  }));
}
