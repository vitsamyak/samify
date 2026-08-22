export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
  };
}

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}
