import { useQuery } from "@tanstack/react-query";
import type {
  PMSBuilding,
  PMSApartment,
  RawBuildingRow,
  RawApartmentRow,
} from "@/lib/pms-types";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

function mapApartment(raw: RawApartmentRow): PMSApartment {
  const photos =
    raw.photos ?? raw.apartment_photos ?? [];
  return {
    id: String(raw.apartment_id ?? raw.id ?? ""),
    name: raw.apartment_name ?? raw.name ?? "",
    description: raw.apartment_description ?? raw.description ?? "",
    photos: photos.map((p) => ({ url: p.url, caption: p.caption })),
    guests: raw.max_guests ?? raw.guests ?? 0,
    bedrooms: raw.bedrooms ?? 0,
    amenities: raw.amenities ?? [],
  };
}

function mapBuilding(raw: RawBuildingRow): PMSBuilding {
  const buildingPhotos = raw.building_photos ?? [];
  return {
    id: String(raw.building_id ?? ""),
    name: raw.building_name ?? "",
    description: raw.building_description ?? "",
    coverPhoto: buildingPhotos[0]?.url,
    apartments: (raw.apartments ?? []).map(mapApartment),
  };
}

async function fetchBuildings(): Promise<PMSBuilding[]> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Supabase credentials not configured");
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/public_buildings_catalog`,
    {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!res.ok) {
    throw new Error(`Supabase error: ${res.status} ${res.statusText}`);
  }

  const data: RawBuildingRow[] = await res.json();
  return data.map(mapBuilding);
}

export function usePMSData() {
  return useQuery<PMSBuilding[], Error>({
    queryKey: ["pms-buildings"],
    queryFn: fetchBuildings,
    staleTime: 10 * 60 * 1000, // 10 minutes
    retry: 2,
  });
}
