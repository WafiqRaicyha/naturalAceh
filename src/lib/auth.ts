export type AdminRole = "super_admin" | "content_editor";

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
}

export interface AuthResult {
  user: AdminUser | null;
  error: string | null;
}

interface MockCredentialEntry {
  email: string;
  password: string;
  user: AdminUser;
}

const SESSION_STORAGE_KEY = "natural-aceh-admin-session-v1";

/**
 * Kredensial Demo Sementara (Hanya untuk Pengujian Lokal).
 * // TODO Phase 2: Replace mock implementation with Supabase Auth (supabase.auth.signInWithPassword)
 */
export const DEMO_ADMIN_CREDENTIALS: MockCredentialEntry[] = [
  {
    email: "admin@naturalaceh.org",
    password: "AdminAceh2026!",
    user: {
      id: "usr-super-admin-01",
      email: "admin@naturalaceh.org",
      name: "Cut Nadia Rahma",
      role: "super_admin",
    },
  },
  {
    email: "editor@naturalaceh.org",
    password: "EditorAceh2026!",
    user: {
      id: "usr-content-editor-01",
      email: "editor@naturalaceh.org",
      name: "Fajar Hidayatullah",
      role: "content_editor",
    },
  },
];

export function getRoleLabel(role: AdminRole): string {
  return role === "super_admin" ? "Super Admin / Approver" : "Content Editor";
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/**
 * Validasi login menggunakan kredensial mock dengan simulasi jeda jaringan 500ms
 * dan menyimpan sesi sementara di sessionStorage.
 *
 * // TODO Phase 2: Replace mock implementation with Supabase Auth (supabase.auth.signInWithPassword)
 */
export async function signInWithPassword(
  email: string,
  password: string
): Promise<AuthResult> {
  await sleep(500);

  const normalizedEmail = email.trim().toLowerCase();
  const matched = DEMO_ADMIN_CREDENTIALS.find(
    (entry) =>
      entry.email.toLowerCase() === normalizedEmail &&
      entry.password === password
  );

  if (!matched) {
    return {
      user: null,
      error: "Email atau kata sandi tidak sesuai.",
    };
  }

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(matched.user)
      );
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }

  return {
    user: matched.user,
    error: null,
  };
}

/**
 * Menghapus sesi sementara dan mengarahkan kembali ke /portal-internal-na/login.
 *
 * // TODO Phase 2: Replace mock implementation with Supabase Auth (supabase.auth.signOut)
 */
export async function signOut(): Promise<void> {
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    window.location.assign("/portal-internal-na/login");
  }
}

/**
 * Membaca status login aktif dari sessionStorage untuk kebutuhan route guard sementara.
 *
 * // TODO Phase 2: Replace mock implementation with Supabase Auth (supabase.auth.getUser / getSession)
 */
export function getCurrentSession(): AdminUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AdminUser>;
    if (
      parsed &&
      typeof parsed.id === "string" &&
      typeof parsed.email === "string" &&
      typeof parsed.name === "string" &&
      (parsed.role === "super_admin" || parsed.role === "content_editor")
    ) {
      return {
        id: parsed.id,
        email: parsed.email,
        name: parsed.name,
        role: parsed.role,
      };
    }
    return null;
  } catch {
    return null;
  }
}
