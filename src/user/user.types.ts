export interface User {
  id?: string
  name: string
  password?: string
  roles: string[]
  createdAt?:string
  updatedAt?:string
}

export interface CreateUserDTO {
  name: string;
  password: string;
}

export type Username = string

export type UserId = string 