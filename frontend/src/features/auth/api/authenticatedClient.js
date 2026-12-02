import { createAuthenticatedClient } from '../../../lib/apiClient';
import useAuthStore from '../hooks/useAuthStore';

export default createAuthenticatedClient(() => useAuthStore.getState().user?.token);
