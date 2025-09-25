export type AuthResult = {
  token: string;
  user: {
    email: string;
    name?: string;
  };
};

export type AuthContextType = {
  token: string | null;
  userEmail: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};
