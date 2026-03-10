export interface PMSPhoto {
  url: string;
  caption?: string;
}

export interface PMSApartment {
  id: string;
  name: string;
  description?: string;
  photos: PMSPhoto[];
  guests: number;
  bedrooms: number;
  amenities: string[];
}

export interface PMSBuilding {
  id: string;
  name: string;
  description?: string;
  coverPhoto?: string;
  apartments: PMSApartment[];
}

// Raw shape from Supabase view
export interface RawBuildingRow {
  building_id?: string;
  building_name?: string;
  building_description?: string;
  building_photos?: Array<{ url: string; caption?: string }> | null;
  apartments?: RawApartmentRow[] | null;
}

export interface RawApartmentRow {
  id?: string;
  apartment_id?: string;
  name?: string;
  apartment_name?: string;
  description?: string;
  apartment_description?: string;
  photos?: Array<{ url: string; caption?: string }> | null;
  apartment_photos?: Array<{ url: string; caption?: string }> | null;
  guests?: number;
  max_guests?: number;
  bedrooms?: number;
  amenities?: string[] | null;
}
