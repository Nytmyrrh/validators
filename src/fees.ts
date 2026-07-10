export type FeeType = "flat" | "percentage";

export interface FeeConfig {
  type: FeeType;
  value: number;
  currency: string;
}
