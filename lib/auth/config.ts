/* Shared Sparkthunder sign-in. Lost Lineages uses the same Supabase project as Knightverge Legacy, so one account works on both. Public values only. */
export const SUPABASE_URL = "https://bcjudgwjteqgujhvbhpx.supabase.co";
export const SUPABASE_KEY = "sb_publishable_56nXyEHgzKy_S0T_Cct5dw_Gf_MwDD-";
export const SITE_KEY = "lost-lineages";
export const MIN_AGE = 13;
const configured = process.env.NEXT_PUBLIC_MY_SPARKTHUNDER_PROVIDER;
export const MY_SPARKTHUNDER_PROVIDER: string | null = configured === "off" ? null : configured || "custom:my-sparkthunder";
export const MY_SPARKTHUNDER_LOGO = "/brand/my-sparkthunder-logo.webp";
