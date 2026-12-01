"use client";

import { createDefaultInvitationConfig, TEMPLATES } from "./constants";
import type {
  InvitationConfig,
  LocalUser,
  OrderRecord,
  OrderStatus,
  RsvpEntry,
  SessionUser,
  TemplateItem,
} from "./types";

const USERS_KEY = "ud_local_users_v1";
const SESSION_KEY = "ud_local_session_v1";
const INVITATIONS_KEY = "ud_local_invitations_v1";
const ORDERS_KEY = "ud_local_orders_v1";
const ADMIN_SESSION_KEY = "ud_superadmin_session_v1";
const RSVP_PREFIX = "ud_local_rsvp_v1_";

export const DEMO_USER_EMAIL = "demo@undangandigital.id";
export const DEMO_USER_PASS = "Demo123!";
export const ADMIN_DEMO_EMAIL = "acyandika2@gmail.com";
export const ADMIN_DEMO_PASS = "Andidika26!";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function emitChange(eventName: string): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(eventName));
  }
}

function ensureDemoSeeded(): void {
  if (!isBrowser()) return;
  const users = readJson<LocalUser[]>(USERS_KEY, []);
  const demoId = "user-demo-1";

  if (!users.some((u) => u.email.toLowerCase() === DEMO_USER_EMAIL)) {
    const demoUser: LocalUser = {
      id: demoId,
      name: "Rizky & Anisa",
      email: DEMO_USER_EMAIL,
      whatsapp: "081234567890",
      password: DEMO_USER_PASS,
      createdAt: new Date().toISOString(),
    };
    writeJson(USERS_KEY, [demoUser, ...users]);

    const existingInvitations = readJson<InvitationConfig[]>(INVITATIONS_KEY, []);
    if (!existingInvitations.some((inv) => inv.ownerId === demoId)) {
      const sampleInv = createDefaultInvitationConfig(TEMPLATES[0], demoId, {
        id: "inv-demo-rizky-anisa",
        title: "Pernikahan Rizky & Anisa",
      });
      writeJson(INVITATIONS_KEY, [sampleInv, ...existingInvitations]);
    }
  }
}

export function getCurrentSession(): SessionUser | null {
  if (!isBrowser()) return null;
  ensureDemoSeeded();
  return readJson<SessionUser | null>(SESSION_KEY, null);
}

export function registerLocalUser(input: {
  name: string;
  email: string;
  whatsapp: string;
  password: string;
}): { ok: true; session: SessionUser } | { ok: false; error: string } {
  ensureDemoSeeded();
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const whatsapp = input.whatsapp.trim();
  const password = input.password;

  if (name.length < 2) {
    return { ok: false, error: "Nama lengkap minimal 2 karakter." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Format email tidak valid." };
  }
  if (password.length < 6) {
    return { ok: false, error: "Password minimal 6 karakter." };
  }

  const users = readJson<LocalUser[]>(USERS_KEY, []);
  if (users.some((u) => u.email.toLowerCase() === email)) {
    return { ok: false, error: "Email sudah terdaftar. Silakan masuk." };
  }

  const newUser: LocalUser = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    email,
    whatsapp,
    password,
    createdAt: new Date().toISOString(),
  };

  writeJson(USERS_KEY, [...users, newUser]);

  const session: SessionUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    whatsapp: newUser.whatsapp,
  };
  writeJson(SESSION_KEY, session);
  emitChange("ud-auth-change");
  return { ok: true, session };
}

export function loginLocalUser(
  emailInput: string,
  passwordInput: string
): { ok: true; session: SessionUser } | { ok: false; error: string } {
  ensureDemoSeeded();
  const email = emailInput.trim().toLowerCase();
  const users = readJson<LocalUser[]>(USERS_KEY, []);
  const found = users.find((u) => u.email.toLowerCase() === email);

  if (!found || found.password !== passwordInput) {
    return { ok: false, error: "Email atau password salah." };
  }

  const session: SessionUser = {
    id: found.id,
    name: found.name,
    email: found.email,
    whatsapp: found.whatsapp,
  };
  writeJson(SESSION_KEY, session);
  emitChange("ud-auth-change");
  return { ok: true, session };
}

export function logoutLocalSession(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(SESSION_KEY);
  emitChange("ud-auth-change");
}

export function getUserInvitations(userId: string): InvitationConfig[] {
  ensureDemoSeeded();
  const all = readJson<InvitationConfig[]>(INVITATIONS_KEY, []);
  return all
    .filter((inv) => inv.ownerId === userId)
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
}

export function getInvitationByIdForUser(
  userId: string,
  invitationId: string
): InvitationConfig | null {
  const list = getUserInvitations(userId);
  return list.find((inv) => inv.id === invitationId) || null;
}

export function findLocalInvitationById(invitationId: string): InvitationConfig | null {
  ensureDemoSeeded();
  const all = readJson<InvitationConfig[]>(INVITATIONS_KEY, []);
  return all.find((inv) => inv.id === invitationId) || null;
}

export function claimTemplateForUser(
  userId: string,
  template: TemplateItem,
  overrides?: Partial<InvitationConfig>
): InvitationConfig {
  ensureDemoSeeded();
  const all = readJson<InvitationConfig[]>(INVITATIONS_KEY, []);
  const created = createDefaultInvitationConfig(template, userId, overrides);
  writeJson(INVITATIONS_KEY, [created, ...all]);
  emitChange("ud-invitations-change");
  return created;
}

export function updateUserInvitation(
  userId: string,
  invitationId: string,
  updated: InvitationConfig
): InvitationConfig | null {
  const all = readJson<InvitationConfig[]>(INVITATIONS_KEY, []);
  const idx = all.findIndex(
    (inv) => inv.id === invitationId && inv.ownerId === userId
  );
  if (idx === -1) return null;

  const saved: InvitationConfig = {
    ...updated,
    id: invitationId,
    ownerId: userId,
    updatedAt: new Date().toISOString(),
  };

  all[idx] = saved;
  writeJson(INVITATIONS_KEY, all);
  emitChange("ud-invitations-change");
  return saved;
}

export function deleteUserInvitation(userId: string, invitationId: string): boolean {
  const all = readJson<InvitationConfig[]>(INVITATIONS_KEY, []);
  const next = all.filter(
    (inv) => !(inv.id === invitationId && inv.ownerId === userId)
  );
  if (next.length === all.length) return false;
  writeJson(INVITATIONS_KEY, next);
  emitChange("ud-invitations-change");
  return true;
}

export function getRsvpEntries(invitationKey: string): RsvpEntry[] {
  const existing = readJson<RsvpEntry[]>(`${RSVP_PREFIX}${invitationKey}`, []);
  if (existing.length > 0) return existing;
  return [
    {
      id: "seed-rsvp-1",
      guestName: "Hendra & Keluarga",
      attendance: "Hadir",
      guestsCount: 2,
      message: "Selamat menempuh hidup baru! Semoga menjadi keluarga sakinah, mawaddah, warahmah.",
      createdAt: "2026-11-28T09:00:00.000Z",
    },
    {
      id: "seed-rsvp-2",
      guestName: "Sinta Rahmawati",
      attendance: "Hadir",
      guestsCount: 1,
      message: "Bahagia selalu sampai maut memisahkan. InsyaAllah hadir!",
      createdAt: "2026-11-29T13:30:00.000Z",
    },
  ];
}

export function addRsvpEntry(
  invitationKey: string,
  entry: Omit<RsvpEntry, "id" | "createdAt">
): RsvpEntry[] {
  const current = getRsvpEntries(invitationKey);
  const newEntry: RsvpEntry = {
    ...entry,
    id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
  };
  const next = [newEntry, ...current];
  writeJson(`${RSVP_PREFIX}${invitationKey}`, next);
  return next;
}

export function getLocalOrders(): OrderRecord[] {
  return readJson<OrderRecord[]>(ORDERS_KEY, []);
}

export function upsertLocalOrder(order: OrderRecord): void {
  const current = getLocalOrders();
  const idx = current.findIndex((o) => o.orderId === order.orderId);
  if (idx >= 0) {
    current[idx] = { ...current[idx], ...order };
  } else {
    current.unshift(order);
  }
  writeJson(ORDERS_KEY, current);
  emitChange("ud-orders-change");
}

export function updateLocalOrderStatus(
  orderId: string,
  status: OrderStatus,
  paidAt?: string | null
): void {
  const current = getLocalOrders();
  const idx = current.findIndex((o) => o.orderId === orderId);
  if (idx === -1) return;
  const now = new Date().toISOString();
  current[idx] = {
    ...current[idx],
    status,
    paidAt:
      status === "SUCCESS"
        ? paidAt || current[idx].paidAt || now
        : current[idx].paidAt,
    updatedAt: now,
  };
  writeJson(ORDERS_KEY, current);
  emitChange("ud-orders-change");
}

export function getAdminSession(): { email: string; name: string } | null {
  return readJson<{ email: string; name: string } | null>(ADMIN_SESSION_KEY, null);
}

export function loginSuperadmin(
  emailInput: string,
  passwordInput: string
): { ok: true } | { ok: false; error: string } {
  const email = emailInput.trim().toLowerCase();
  if (email === ADMIN_DEMO_EMAIL && passwordInput === ADMIN_DEMO_PASS) {
    writeJson(ADMIN_SESSION_KEY, {
      email: ADMIN_DEMO_EMAIL,
      name: "Superadmin Undangan Digital",
    });
    return { ok: true };
  }
  return { ok: false, error: "Kredensial Superadmin tidak valid." };
}

export function logoutSuperadmin(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(ADMIN_SESSION_KEY);
}
