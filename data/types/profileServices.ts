export interface UserProfileDTO {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
  isActive: boolean;
  status: string;
  createdAt: string;
  country: string | null;
  ultimaVerificacion: {
    status: string;
    updatedAt: string;
  };
  // Keeping some legacy fields as optional if they are still needed or returned
  profilePictureUrl?: string | null;
  socials?: any;
  nickName?: string;
  phone?: string | null;
  identification?: string | null;
  birthday?: string | null;
}

// Alias for backward compatibility if needed, or use UserProfileDTO directly
export type ProfileResponse = UserProfileDTO;

export interface UpdatePictureResponse {
  message: string;
  result: {
    imgUrl: string;
  };
}

export interface UpdateNicknameResponse {
  id: string;
  user: {
    id: string;
    role: string;
    termsAccepted: boolean;
    createdAt: string;
    validatedAt: string | null;
    isActive: boolean;
    isValidated: boolean;
    userValidated: boolean;
    refreshToken: string;
  };
  firstName: string;
  lastName: string;
  nickName: string;
  email: string;
  identification: string | null;
  phone: string | null;
  birthday: string | null;
  age: number | null;
  gender: string;
  lastActivity: string | null;
  profilePictureUrl: string;
}

export interface UpdatePhoneResponse {
  id: string;
  user: {
    id: string;
    role: string;
    termsAccepted: boolean;
    createdAt: string;
    validatedAt: string | null;
    isActive: boolean;
    isValidated: boolean;
    userValidated: boolean;
    refreshToken: string;
  };
  firstName: string;
  lastName: string;
  nickName: string;
  email: string;
  identification: string | null;
  phone: string | null;
  birthday: string | null;
  age: number | null;
  gender: string;
  lastActivity: string | null;
  profilePictureUrl: string;
}

export interface UpdateProfileResponse {
  id: string;
  user: EditUser;
  firstName: string;
  lastName: string;
  nickName?: string;
  nickname?: string;
  email: string;
  identification: string | null;
  phone: string | null;
  birthday: string | null;
  age: number | null;
  gender: string | null;
  lastActivity: string | null;
  profilePictureUrl: string | null;
}

export interface EditUser {
  id: string;
  locations?: EditUserLocation[];
  role: string;
  termsAccepted: boolean;
  createdAt: string;
  validatedAt: string | null;
  isActive: boolean;
  isValidated: boolean;
  userValidated: boolean;
}

export interface EditUserLocation {
  id: string;
  country: string;
  department: string;
  postalCode: string;
  date: string;
}
