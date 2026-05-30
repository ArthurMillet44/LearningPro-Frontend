export interface ProfileUpdateInput {
  firstName: string;
  lastName: string;
  phone?: string | null;
  address?: string | null;
}

export interface ProfileUpdateErrors {
  [key: string]: string | undefined;
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  general?: string;
}

export interface ChangePasswordFormData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordErrors {
  [key: string]: string | undefined;
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
  general?: string;
}

export interface DeleteAccountFormData {
  password: string;
  confirmationText: string;
}

export interface DeleteAccountErrors {
  [key: string]: string | undefined;
  password?: string;
  confirmationText?: string;
  general?: string;
}

export interface ProfileActionResult {
  success: boolean;
  message?: string;
}

export interface Transaction {
  courseTitle: string;
  price: number;
  createdAt: string;
}
