export type CategoryId = string

export type CategoryName = string

export interface Category {
  id?: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
}