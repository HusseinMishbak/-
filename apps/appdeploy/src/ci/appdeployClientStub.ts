// Test-only adapter for local CI builds.
// AppDeploy injects the real @appdeploy/client package in its deployment runtime.
// This file is selected only when UR_CI_APPDEPLOY_STUB=true; production builds never alias it.

type ApiResponse = { data: Record<string, unknown> };

const emptyResponse = (): ApiResponse => ({ data: {} });

export const auth = {
  async getUser() {
    return null;
  },
  async signInWithRedirect() {
    throw new Error('Authentication is not available in the isolated local CI build.');
  },
  async signOut() {
    return;
  },
  isSignedIn() {
    return false;
  },
};

export const api = {
  async get(_url: string, _config?: Record<string, unknown>): Promise<ApiResponse> {
    return emptyResponse();
  },
  async post(_url: string, _data?: unknown): Promise<ApiResponse> {
    return emptyResponse();
  },
  async put(_url: string, _data?: unknown): Promise<ApiResponse> {
    return emptyResponse();
  },
  async delete(_url: string, _config?: Record<string, unknown>): Promise<ApiResponse> {
    return emptyResponse();
  },
};
