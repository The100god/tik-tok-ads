// types/oauth.ts

export interface OAuthToken {
  accessToken: string;
  expiresIn: number;
}

export type OAuthErrorType =
  | "INVALID_CLIENT"
  | "MISSING_SCOPE"
  | "TOKEN_EXPIRED"
  | "GEO_RESTRICTED"
  | "UNKNOWN";

export interface OAuthError {
  type: OAuthErrorType;
  message: string;
}
