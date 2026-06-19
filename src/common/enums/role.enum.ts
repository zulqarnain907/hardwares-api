export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  STAFF = 'STAFF',
  CUSTOMER = 'CUSTOMER',
}

export enum Permission {
  // Dashboard
  DASHBOARD_VIEW = 'dashboard:view',
  // Users
  USER_CREATE = 'user:create',
  USER_READ = 'user:read',
  USER_UPDATE = 'user:update',
  USER_DELETE = 'user:delete',
  USER_BLOCK = 'user:block',
  // Products
  PRODUCT_CREATE = 'product:create',
  PRODUCT_READ = 'product:read',
  PRODUCT_UPDATE = 'product:update',
  PRODUCT_DELETE = 'product:delete',
  // Categories
  CATEGORY_CREATE = 'category:create',
  CATEGORY_READ = 'category:read',
  CATEGORY_UPDATE = 'category:update',
  CATEGORY_DELETE = 'category:delete',
  // Inventory
  INVENTORY_READ = 'inventory:read',
  INVENTORY_UPDATE = 'inventory:update',
  // Orders
  ORDER_READ = 'order:read',
  ORDER_UPDATE = 'order:update',
  // Payments
  PAYMENT_READ = 'payment:read',
  PAYMENT_UPDATE = 'payment:update',
  // Dispatch
  DISPATCH_CREATE = 'dispatch:create',
  DISPATCH_READ = 'dispatch:read',
  DISPATCH_UPDATE = 'dispatch:update',
  // Enquiries
  ENQUIRY_READ = 'enquiry:read',
  ENQUIRY_UPDATE = 'enquiry:update',
  // Reports
  REPORT_VIEW = 'report:view',
  // Files
  FILE_UPLOAD = 'file:upload',
  // Audit
  AUDIT_READ = 'audit:read',
}

export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  [UserRole.SUPER_ADMIN]: Object.values(Permission),
  [UserRole.ADMIN]: [
    Permission.DASHBOARD_VIEW,
    Permission.USER_CREATE,
    Permission.USER_READ,
    Permission.USER_UPDATE,
    Permission.PRODUCT_CREATE,
    Permission.PRODUCT_READ,
    Permission.PRODUCT_UPDATE,
    Permission.CATEGORY_CREATE,
    Permission.CATEGORY_READ,
    Permission.CATEGORY_UPDATE,
    Permission.INVENTORY_READ,
    Permission.INVENTORY_UPDATE,
    Permission.ORDER_READ,
    Permission.ORDER_UPDATE,
    Permission.PAYMENT_READ,
    Permission.PAYMENT_UPDATE,
    Permission.DISPATCH_CREATE,
    Permission.DISPATCH_READ,
    Permission.DISPATCH_UPDATE,
    Permission.ENQUIRY_READ,
    Permission.ENQUIRY_UPDATE,
    Permission.REPORT_VIEW,
    Permission.FILE_UPLOAD,
  ],
  [UserRole.MANAGER]: [
    Permission.DASHBOARD_VIEW,
    Permission.USER_READ,
    Permission.PRODUCT_READ,
    Permission.INVENTORY_READ,
    Permission.INVENTORY_UPDATE,
    Permission.ORDER_READ,
    Permission.ORDER_UPDATE,
    Permission.PAYMENT_READ,
    Permission.DISPATCH_READ,
    Permission.ENQUIRY_READ,
    Permission.ENQUIRY_UPDATE,
    Permission.REPORT_VIEW,
  ],
  [UserRole.STAFF]: [
    Permission.DASHBOARD_VIEW,
    Permission.PRODUCT_READ,
    Permission.ORDER_READ,
    Permission.DISPATCH_READ,
    Permission.ENQUIRY_READ,
  ],
  [UserRole.CUSTOMER]: [
    Permission.PRODUCT_READ,
  ],
};