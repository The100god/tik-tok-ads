export type Objective = "Traffic" | "Conversions";

export interface AdFormData {
  campaignName: string;
  objective: Objective;
  adText: string;
  cta: string;
  musicOption: "existing" | "upload" | "none";
  musicId?: string;
}
