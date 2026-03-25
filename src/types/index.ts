/**
 * StartClaw - Type Definitions
 * Comprehensive TypeScript interfaces for the SaaS application
 */

// User and Authentication Types
export interface User {
  id: string;
  email: string;
  emailVerified: Date | null;
  name: string | null;
  image: string | null;
  passwordHash: string | null;
  createdAt: Date;
  updatedAt: Date;
  subscription: Subscription | null;
  instances: Instance[];
  accounts: Account[];
}

export interface Account {
  id: string;
  userId: string;
  type: string; // 'credentials' | 'oauth'
  provider: string; // 'github', 'google', 'credentials'
  providerAccountId: string;
  refresh_token: string | null;
  access_token: string | null;
  expires_at: number | null;
  token_type: string | null;
  scope: string | null;
  id_token: string | null;
  session_state: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: string;
  sessionToken: string;
  userId: string;
  user: User;
  expires: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface VerificationToken {
  identifier: string;
  token: string;
  expires: Date;
}

// Subscription and Billing Types
export type PlanType = 'STARTER' | 'PRO' | 'BUSINESS';

export interface Plan {
  id: PlanType;
  name: string;
  description: string;
  price: number;
  interval: 'month' | 'year';
  maxInstances: number;
  features: string[];
  stripePriceId: string;
}

export interface Subscription {
  id: string;
  userId: string;
  user: User;
  planId: PlanType;
  stripeSubscriptionId: string | null;
  stripeCustomerId: string | null;
  currentPeriodStart: Date | null;
  currentPeriodEnd: Date | null;
  cancelAtPeriodEnd: boolean;
  canceledAt: Date | null;
  status: 'active' | 'past_due' | 'canceled' | 'unpaid' | 'incomplete' | 'incomplete_expired' | 'trialing';
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentMethod {
  id: string;
  userId: string;
  stripePaymentMethodId: string;
  type: 'card';
  card: {
    brand: string;
    last4: string;
    expMonth: number;
    expYear: number;
  };
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Instance Types
export type InstanceStatus =
  | 'pending'
  | 'provisioning'
  | 'running'
  | 'stopping'
  | 'stopped'
  | 'error'
  | 'destroying'
  | 'destroyed';

export interface Instance {
  id: string;
  userId: string;
  user: User;
  name: string;
  subdomain: string;
  status: InstanceStatus;
  region: string;
  ipAddress: string | null;
  dockerImageTag: string;
  environmentVariables: Record<string, string>;
  sslEnabled: boolean;
  customDomain: string | null;
  uptime: number; // percentage
  createdAt: Date;
  updatedAt: Date;
  lastStatusCheck: Date;
  logs: InstanceLog[];
  backup: InstanceBackup | null;
}

export interface InstanceLog {
  id: string;
  instanceId: string;
  instance: Instance;
  message: string;
  level: 'info' | 'warn' | 'error';
  createdAt: Date;
}

export interface InstanceBackup {
  id: string;
  instanceId: string;
  instance: Instance;
  size: number; // bytes
  createdAt: Date;
  expiresAt: Date;
  s3Path: string;
}

// API Request/Response Types
export interface CreateInstanceRequest {
  name: string;
  region: 'us-east-1' | 'us-west-1' | 'eu-west-1' | 'ap-southeast-1';
  subdomain: string;
  environmentVariables?: Record<string, string>;
  sslEnabled?: boolean;
}

export interface UpdateInstanceRequest {
  name?: string;
  environmentVariables?: Record<string, string>;
  customDomain?: string;
}

export interface ProvisioningResponse {
  success: boolean;
  instanceId: string;
  message: string;
  url?: string;
}

export interface InstanceStatusResponse {
  id: string;
  name: string;
  status: InstanceStatus;
  uptime: number;
  lastUpdated: Date;
  url: string;
}

// NextAuth Session Type
export interface NextAuthSession {
  user: {
    id: string;
    email: string;
    name: string | null;
    image: string | null;
  };
  expires: string;
}

// Error Response Type
export interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: Date;
  requestId?: string;
}

// Pagination Types
export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

// Audit Log Types
export type AuditAction =
  | 'CREATE_INSTANCE'
  | 'DELETE_INSTANCE'
  | 'START_INSTANCE'
  | 'STOP_INSTANCE'
  | 'UPDATE_INSTANCE'
  | 'UPGRADE_SUBSCRIPTION'
  | 'DOWNGRADE_SUBSCRIPTION'
  | 'LOGIN'
  | 'LOGOUT'
  | 'UPDATE_PROFILE';

export interface AuditLog {
  id: string;
  userId: string;
  action: AuditAction;
  resourceType: string;
  resourceId: string | null;
  changes: Record<string, unknown>;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: Date;
}

// Feature Flags
export interface FeatureFlags {
  betaFeatures: boolean;
  advancedMonitoring: boolean;
  customDomains: boolean;
  autoBackup: boolean;
  sslManager: boolean;
}

export interface FeatureFlagResponse {
  flags: FeatureFlags;
  userId: string;
  planId: PlanType;
}
