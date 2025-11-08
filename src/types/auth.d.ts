export interface DecodedToken {
  sub: number;
  username: string;
  role: string;
  iat: number;
  exp: number;
}

export interface AuthContextData {
  user: DecodedToken | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}
