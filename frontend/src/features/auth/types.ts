export type Role = 'ADMIN' | 'CUSTOMER';

export interface AuthUser {
    token: string;
    username: string;
    role: Role;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegistrationData extends LoginCredentials {
    username: string;
    phone: string;
}
