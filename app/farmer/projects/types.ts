export type FarmerProject = {
  id: number;
  title: string | null;
  crop_name: string;
  description: string;
  required_funding: number | string;
  start_date: string;
  end_date: string;
  status: string;
  land_id: number | null;
  created_at: string;
  updated_at: string;
};
