import type { ShippingAddress } from "@/types";

interface NominatimAddress {
  road?: string;
  house_number?: string;
  suburb?: string;
  neighbourhood?: string;
  city?: string;
  town?: string;
  village?: string;
  state?: string;
  postcode?: string;
  country?: string;
}

interface NominatimResponse {
  display_name?: string;
  address?: NominatimAddress;
}

export function getCurrentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is not supported by your browser"));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 60000,
    });
  });
}

export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<Partial<ShippingAddress>> {
  const url = new URL("https://nominatim.openstreetmap.org/reverse");
  url.searchParams.set("lat", String(latitude));
  url.searchParams.set("lon", String(longitude));
  url.searchParams.set("format", "json");
  url.searchParams.set("addressdetails", "1");

  const response = await fetch(url.toString(), {
    headers: { "Accept-Language": "en" },
  });

  if (!response.ok) {
    throw new Error("Could not resolve your location");
  }

  const data = (await response.json()) as NominatimResponse;
  const addr = data.address ?? {};

  const streetParts = [addr.house_number, addr.road].filter(Boolean);
  const locality = addr.suburb ?? addr.neighbourhood;
  const addressLine =
    streetParts.length > 0
      ? [...streetParts, locality].filter(Boolean).join(", ")
      : (data.display_name?.split(",").slice(0, 2).join(", ") ?? "");

  return {
    address: addressLine,
    city: addr.city ?? addr.town ?? addr.village ?? "",
    state: addr.state ?? "",
    zipCode: addr.postcode ?? "",
    country: "Pakistan",
  };
}
