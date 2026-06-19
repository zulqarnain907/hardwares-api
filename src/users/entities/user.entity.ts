export class User {
  id?: string;
  email?: string;
  phone?: string;
  password?: string;
  name?: string;
  isActive?: boolean;
  isVerified?: boolean;
  lastLoginAt?: Date;
  roleId?: string;
  role?: {
    id: string;
    name: string;
    description?: string;
    permissions: string[];
  };
  customer?: {
    id?: string;
    address?: string;
    state?: string;
    city?: string;
    pincode?: string;
  };
  createdAt?: Date;
  updatedAt?: Date;
}
