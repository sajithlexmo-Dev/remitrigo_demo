export type Position = {
  id: string;
  slug: string;
  title: string;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  qualifications: string;
  offer: string[];
  status: "open" | "closed";
  createdAt: string;
  updatedAt: string;
};

export type StoredCv = {
  storedName: string;
  originalName: string;
  size: number;
  type: string;
};

export type Application = {
  id: string;
  positionId: string;
  positionTitle: string;
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  message: string;
  /** General applications (Join us page) only */
  location?: string;
  experience?: string;
  cv: StoredCv | null;
  createdAt: string;
};
