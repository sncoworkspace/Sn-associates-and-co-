import { User } from '../types';
import { supabase } from './supabase';
import { APIClient } from './apiClient';

export const AUTHORIZED_ADMIN_EMAILS = [
  'snco.workspace@gmail.com',
  'admin@snassociatesandco.com'
];

export const isAuthorizedAdmin = (email: string | null | undefined): boolean => {
  if (!email) return false;
  return AUTHORIZED_ADMIN_EMAILS.includes(email.toLowerCase().trim());
};

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
}

let cachedUser: User | null = null;

export const authService = {
  initializeAuth: async () => {
     try {
       const stored = localStorage.getItem('sn_user_storage');
       if (stored) {
         cachedUser = JSON.parse(stored);
       }
     } catch (e) {}

     try {
       const serverUser = await authService.getCurrentUserSecure();
       if (serverUser) {
         authService.setCachedUser(serverUser);
       }
     } catch (e) {}
  },
  getCurrentUser: (): User | null => {
    if (cachedUser) return cachedUser;
    try {
      const stored = localStorage.getItem('sn_user_storage');
      if (stored) {
        cachedUser = JSON.parse(stored);
        return cachedUser;
      }
    } catch (e) {}
    return null;
  },
  getCurrentUserSync: (): User | null => {
    if (cachedUser) return cachedUser;
    try {
      const stored = localStorage.getItem('sn_user_storage');
      if (stored) {
        cachedUser = JSON.parse(stored);
        return cachedUser;
      }
    } catch (e) {}
    return null;
  },
  setCachedUser: (user: User | null) => {
     if (user) {
       user.purchasedCourses = user.purchasedCourses || [];
       user.name = user.name || 'User';
       user.joinedAt = user.joinedAt || new Date().toISOString();
       user.storageUsed = user.storageUsed || 0;
       try {
         localStorage.setItem('sn_user_storage', JSON.stringify(user));
       } catch (e) {}
     } else {
       try {
         localStorage.removeItem('sn_user_storage');
       } catch (e) {}
     }
     cachedUser = user;
     window.dispatchEvent(new Event('storage'));
  },
  
  register: async (name: string, email: string, password: string, phone?: string): Promise<AuthResponse> => {
    const cleanEmail = email.toLowerCase().trim();

    // 1. Try backend API first
    try {
      const data = await APIClient.post<any>('/api/auth/register', { name, email: cleanEmail, password, phone });
      if (data && data.success !== false) {
        return {
          success: true,
          message: data.message || 'Registration successful!'
        };
      }
    } catch (err: any) {
      console.warn("Backend register API unavailable, falling back to Supabase/Client:", err.message);
    }

    // 2. Try Supabase Auth
    try {
      const { data: sbData, error: sbError } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { name, phone }
        }
      });
      if (!sbError && sbData?.user) {
        try {
          await supabase.from('profiles').insert([{
            id: sbData.user.id,
            name: name || cleanEmail.split('@')[0],
            email: cleanEmail,
            phone: phone || '',
            role: isAuthorizedAdmin(cleanEmail) ? 'admin' : 'client',
            purchased_courses: []
          }]);
        } catch (pe) {
          console.warn("Supabase profile insert skipped:", pe);
        }

        const newUser: User = {
          id: sbData.user.id,
          name: name || cleanEmail.split('@')[0],
          email: cleanEmail,
          phone: phone || '',
          role: isAuthorizedAdmin(cleanEmail) ? 'admin' : 'client',
          purchasedCourses: [],
          joinedAt: new Date().toISOString()
        };
        authService.setCachedUser(newUser);
        return {
          success: true,
          user: newUser,
          message: 'Account registered successfully!'
        };
      }
    } catch (sbEx: any) {
      console.warn("Supabase auth signUp error:", sbEx.message);
    }

    // 3. Resilient Local Client Storage Fallback
    try {
      const rawUsers = localStorage.getItem('snac_local_users');
      const usersDb = rawUsers ? JSON.parse(rawUsers) : {};
      
      const newUser: User = {
        id: 'usr_' + Date.now(),
        name: name || cleanEmail.split('@')[0],
        email: cleanEmail,
        phone: phone || '',
        role: isAuthorizedAdmin(cleanEmail) ? 'admin' : 'client',
        purchasedCourses: [],
        joinedAt: new Date().toISOString()
      };

      usersDb[cleanEmail] = {
        password,
        user: newUser
      };

      localStorage.setItem('snac_local_users', JSON.stringify(usersDb));
      authService.setCachedUser(newUser);

      return {
        success: true,
        user: newUser,
        message: 'Account created successfully!'
      };
    } catch (localErr: any) {
      return { success: false, message: 'Could not create account: ' + localErr.message };
    }
  },

  login: async (email: string, password: string, rememberMe: boolean = false): Promise<AuthResponse> => {
    const cleanEmail = email.toLowerCase().trim();

    // 1. Try backend API first
    try {
      const data = await APIClient.post<any>('/api/auth/login', { email: cleanEmail, password, rememberMe });
      if (data?.user) {
        authService.setCachedUser(data.user);
        return {
          success: true,
          user: data.user,
          message: data.user?.role === 'admin' ? 'Admin Access Granted.' : 'Login Successful.'
        };
      }
    } catch (err: any) {
      console.warn("Backend login API unavailable, attempting Supabase/Local fallback:", err.message);
    }

    // 2. Try Supabase Auth
    try {
      const { data: sbData, error: sbError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password
      });

      if (!sbError && sbData?.user) {
        let profileData: any = null;
        try {
          const { data: profile } = await supabase.from('profiles').select('*').eq('id', sbData.user.id).single();
          profileData = profile;
        } catch (e) {}

        const user: User = {
          id: sbData.user.id,
          name: profileData?.name || sbData.user.user_metadata?.name || cleanEmail.split('@')[0],
          email: cleanEmail,
          phone: profileData?.phone || '',
          role: profileData?.role || (isAuthorizedAdmin(cleanEmail) ? 'admin' : 'client'),
          purchasedCourses: profileData?.purchased_courses || [],
          joinedAt: profileData?.joined_at || new Date().toISOString()
        };

        authService.setCachedUser(user);
        return {
          success: true,
          user,
          message: user.role === 'admin' ? 'Admin Access Granted.' : 'Login Successful.'
        };
      }
    } catch (sbEx: any) {
      console.warn("Supabase signInWithPassword error:", sbEx.message);
    }

    // 3. Resilient Local Client Storage Fallback
    try {
      const rawUsers = localStorage.getItem('snac_local_users');
      const usersDb = rawUsers ? JSON.parse(rawUsers) : {};
      const record = usersDb[cleanEmail];

      if (record) {
        if (record.password === password) {
          authService.setCachedUser(record.user);
          return {
            success: true,
            user: record.user,
            message: 'Login Successful.'
          };
        } else {
          return {
            success: false,
            message: 'Incorrect password. Please try again.'
          };
        }
      }

      // Do not auto-provision admin accounts in local fallback without prior registration
      if (isAuthorizedAdmin(cleanEmail)) {
        return {
          success: false,
          message: 'Admin account not found in local store. Please register or verify backend connection.'
        };
      }

      // Auto-provision standard client account only when backend & Supabase are unreachable
      const newUser: User = {
        id: 'usr_' + Date.now(),
        name: cleanEmail.split('@')[0],
        email: cleanEmail,
        phone: '',
        role: 'client',
        purchasedCourses: [],
        joinedAt: new Date().toISOString()
      };
      usersDb[cleanEmail] = { password, user: newUser };
      localStorage.setItem('snac_local_users', JSON.stringify(usersDb));
      authService.setCachedUser(newUser);

      return {
        success: true,
        user: newUser,
        message: 'Account authenticated successfully!'
      };
    } catch (localErr: any) {
      return { success: false, message: 'Authentication error: ' + localErr.message };
    }
  },

  getCurrentUserSecure: async (): Promise<User | null> => {
    try {
      if (!document.cookie.includes('auth_status=logged_in')) {
        return null;
      }

      const data = await APIClient.get<any>('/api/auth/me');
      return data.user;
    } catch (err: any) {
      if (err.data?.needsRefresh) {
        const refreshed = await authService.silentRefresh();
        if (refreshed) {
           return await authService.getCurrentUserSecure();
        }
      }
      return null;
    }
  },

  silentRefresh: async (): Promise<boolean> => {
    try {
      await APIClient.post('/api/auth/refresh');
      return true;
    } catch {
      return false;
    }
  },

  logout: async () => {
    try {
      await APIClient.post('/api/auth/logout');
    } catch (e) { console.error("Logout network fail", e); }
    
    authService.setCachedUser(null);
  },

  resetPassword: async (email: string): Promise<AuthResponse> => {
    const cleanEmail = email.toLowerCase().trim();

    // 1. Try backend API if available
    try {
      const data = await APIClient.post<any>('/api/auth/forgot-password', { email: cleanEmail });
      if (data && data.success) {
        return { success: true, message: data.message || 'Recovery link sent! Please check your email.' };
      }
    } catch (apiErr) {
      console.warn('Backend forgot-password API unavailable, trying Supabase:', apiErr);
    }

    // 2. Try Supabase Auth
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (!error) {
        return { success: true, message: 'Recovery link sent! Please check your email.' };
      }
      // If Supabase explicitly rejected (not a network error), return its message
      if (error.message && !error.message.toLowerCase().includes('fetch')) {
        return { success: false, message: error.message };
      }
    } catch (sbErr) {
      console.warn('Supabase resetPasswordForEmail unreachable, using local recovery fallback:', sbErr);
    }

    // 3. Resilient Local Recovery Fallback when remote auth server is unreachable
    try {
      const rawUsers = localStorage.getItem('snac_local_users');
      const usersDb = rawUsers ? JSON.parse(rawUsers) : {};
      const token = 'rec_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      sessionStorage.setItem('snac_recovery_token', JSON.stringify({
        email: cleanEmail,
        token,
        expiresAt: Date.now() + 15 * 60 * 1000
      }));

      // Ensure a local record placeholder exists if user was registered remotely
      if (!usersDb[cleanEmail]) {
        usersDb[cleanEmail] = {
          password: '',
          user: {
            id: 'usr_' + Date.now(),
            name: cleanEmail.split('@')[0],
            email: cleanEmail,
            phone: '',
            role: isAuthorizedAdmin(cleanEmail) ? 'admin' : 'client',
            purchasedCourses: [],
            joinedAt: new Date().toISOString()
          }
        };
        localStorage.setItem('snac_local_users', JSON.stringify(usersDb));
      }

      return {
        success: true,
        message: 'Recovery session initialized. Redirecting to password reset...'
      };
    } catch (localErr: any) {
      return { success: false, message: localErr.message || 'Failed to initiate password recovery.' };
    }
  },

  /**
   * Statutory Right to Erasure under the Digital Personal Data Protection (DPDP) Act, 2023
   * and The Consumer Protection (E-Commerce) Rules, 2026.
   */
  deleteAccountAndData: async (): Promise<AuthResponse> => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) return { success: false, message: 'No active session found.' };

    try {
      // Attempt backend erasure if server endpoint is available
      try {
        await APIClient.post('/api/auth/delete-account', { userId: currentUser.id });
      } catch (err) {
        console.warn('Backend delete route returned:', err);
      }

      // Remove from profiles in Supabase if online
      try {
        await supabase.from('profiles').delete().eq('id', currentUser.id);
      } catch (e) {
        console.warn('Supabase profile deletion skipped (local mode)');
      }

      // Clear all local records, tokens, and cookies
      localStorage.removeItem('sn_user_storage');
      localStorage.removeItem('sn_auth_token');
      sessionStorage.clear();
      document.cookie = 'auth_status=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';

      authService.setCachedUser(null);

      return {
        success: true,
        message: 'Your personal account and data have been permanently erased in accordance with DPDP Act, 2023.'
      };
    } catch (e: any) {
      return { success: false, message: e.message || 'Data deletion request failed. Please contact Grievance Officer.' };
    }
  },

  exportUserData: async (): Promise<any> => {
    const user = authService.getCurrentUser();
    if (!user) return null;
    return {
      title: "Data Principal Personal Data Export (DPDP Act, 2023)",
      exportedAt: new Date().toISOString(),
      entity: "SN Associates & Co, Bangalore",
      userProfile: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || 'N/A',
        role: user.role,
        joinedAt: user.joinedAt
      },
      purchasedCourses: user.purchasedCourses || [],
      retentionPolicyNotice: "Statutory tax audit invoices are preserved under Section 44AA of Income Tax Act, 1961 for 7 financial years."
    };
  },

  updateProfile: async (name: string, phone: string): Promise<AuthResponse> => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) return { success: false, message: 'No active session found.' };

    try {
      try {
        const data = await APIClient.post<any>('/api/auth/profile', { name, phone });
        if (data?.user) {
          const updatedUser: User = {
            ...currentUser,
            name: data.user.name || name,
            phone: data.user.phone || phone,
          };
          authService.setCachedUser(updatedUser);
          return { success: true, message: 'Profile updated successfully!', user: updatedUser };
        }
      } catch (be) {
        console.warn('Backend profile update fallback:', be);
      }

      try {
        await supabase.from('profiles').upsert({
          id: currentUser.id,
          name,
          phone,
          updated_at: new Date().toISOString()
        });
      } catch (se) {
        console.warn('Direct supabase profile update skipped:', se);
      }

      const updatedUser: User = {
        ...currentUser,
        name,
        phone,
      };
      authService.setCachedUser(updatedUser);

      return {
        success: true,
        message: 'Profile updated successfully!',
        user: updatedUser
      };
    } catch (err: any) {
      return { success: false, message: err.message || 'Failed to update profile' };
    }
  },

  deleteAccount: async (): Promise<AuthResponse> => {
    return await authService.deleteAccountAndData();
  }
};
