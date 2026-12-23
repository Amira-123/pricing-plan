import type { BillingCycle } from "../types";

export const getCycleLabel = (cycle: BillingCycle): string =>
  cycle === "yearly" ? "Yearly" : "Monthly";
