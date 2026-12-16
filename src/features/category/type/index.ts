export type CategoryStatus = "ACTIVE" | "HIDDEN";

export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  color: string;
  status: CategoryStatus;
  deleted: boolean;
  createdAt: string; // ISO-8601 timestamp from Java Instant
  updatedAt: string; // ISO-8601 timestamp from Java Instant
}

export interface CategoryCreateRequest {
  name: string;
  description?: string;
  slug: string;
  color: string;
}

export interface CategoryUpdateRequest {
  name: string;
  description: string;
  slug: string;
  color: string;
  status: CategoryStatus;
}

export interface CategoryPatchRequest {
  name?: string;
  description?: string;
  slug?: string;
  color?: string;
  status?: CategoryStatus;
}

