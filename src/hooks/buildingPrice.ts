import { useState } from "react";
import type { BillingCycle } from "../types";

export const usePricingBuilder = () => {
  const [cycle, setCycle] = useState<BillingCycle>("yearly");
  return { cycle, setCycle };
};
