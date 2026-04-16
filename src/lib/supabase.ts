import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://byrparxhixmoqnjaxokz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5cnBhcnhoaXhtb3FuamF4b2t6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMTAxNjUsImV4cCI6MjA5MTY4NjE2NX0.u7mI0bQWLsMXmj709PWf3wD2IX0j3dnfgD6MROpZcF0';

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Category = {
  id: string;
  slug: string;
  name: string;
  name_en: string;
  min_price: number | null;
  max_price: number | null;
  description: string;
  color: string;
  icon: string;
  sort_order: number;
};

export type Brand = {
  id: string;
  slug: string;
  name: string;
  category_slug: string;
  logo_url: string | null;
  logo_domain: string | null;
  description: string;
  website_url: string;
  price_min: number;
  price_max: number;
  country: string;
  tags: string[];
  featured: boolean;
};
