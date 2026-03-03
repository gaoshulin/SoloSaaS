import { unstable_cache } from "next/cache";

interface ExchangeRates {
  rates: Record<string, number>;
  base: string;
  date: string;
}

const fetchRates = unstable_cache(
  async (): Promise<ExchangeRates> => {
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
    if (!res.ok) {
      throw new Error("Failed to fetch exchange rates");
    }
    return res.json();
  },
  ["exchange-rates"],
  { revalidate: 3600 } // cache for 1 hour
);

export async function getUsdToCnyRate(): Promise<number> {
  try {
    const data = await fetchRates();
    return data.rates["CNY"] ?? 7.25;
  } catch {
    return 7.25; // fallback rate
  }
}

export async function convertToCny(usdAmount: number): Promise<number> {
  const rate = await getUsdToCnyRate();
  return usdAmount * rate;
}
