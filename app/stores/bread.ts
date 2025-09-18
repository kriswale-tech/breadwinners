import type { BreadType } from "../types/breadTypes";
import breadData from "../lib/breadData.json";
import { sanity, breadsQuery } from "~/utils/sanity";
import { normalizeBreadTypes } from "~/utils/normalizeBreadTypes";

export const useBreadStore = defineStore("bread", () => {
  const breads = ref<BreadType[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const signatureBreads = computed(() => {
    return breads.value.filter((bread) => bread.category === "Signature");
  });

  const killerDealsBreads = computed(() => {
    return breads.value.filter((bread) => bread.category === "Killer Deals");
  });

  const comboPackages = computed(() => {
    return breads.value.filter((bread) => bread.category === "Combo Packages");
  });

  // Function to fetch bread data from Sanity
  const fetchBreadsFromSanity = async () => {
    try {
      isLoading.value = true;
      error.value = null;

      const sanityData = await sanity.fetch(breadsQuery);
      console.log("Fetched from Sanity:", sanityData);

      if (sanityData && Array.isArray(sanityData)) {
        // transform the data to match our types with normalizeBreadTypes util function
        breads.value = normalizeBreadTypes(sanityData);
        console.log("Updated breads store with Sanity data:", sanityData);
        console.log("Updated breads store with normalized data:", breads.value);
      }
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : "Failed to fetch bread data";
      console.error("Error fetching bread data:", err);
    } finally {
      isLoading.value = false;
    }
  };

  return {
    breads,
    signatureBreads,
    killerDealsBreads,
    comboPackages,
    isLoading,
    error,
    fetchBreadsFromSanity,
  };
});
