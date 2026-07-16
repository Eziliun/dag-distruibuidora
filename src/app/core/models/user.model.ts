export type AuthMode = 'anonymous' | 'visitor' | 'authenticated';

export interface User {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly companyName: string;
  readonly cnpj: string;
}

export interface AuthState {
  readonly mode: AuthMode;
  readonly user: User | null;
  readonly token: string | null;
}

export interface MockUserRecord extends User {
  readonly password: string;
}
