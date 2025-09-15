import type { BreadType } from "../types/breadTypes";
import breadData from "../lib/breadData.json";

export const useBreadStore = defineStore("bread", () => {
  const breads = ref<BreadType[]>(breadData as BreadType[]);

  const signatureBreads = computed(() => {
    return breads.value.filter((bread) => bread.category === "Signature");
  });

  const killerDealsBreads = computed(() => {
    return breads.value.filter((bread) => bread.category === "Killer Deals");
  });

  const comboPackages = computed(() => {
    return breads.value.filter((bread) => bread.category === "Combo Packages");
  });

  return {
    breads,
    signatureBreads,
    killerDealsBreads,
    comboPackages,
  };
});
