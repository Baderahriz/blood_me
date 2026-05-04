import { projectId, publicAnonKey } from '../../../utils/supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-ecb51e91`;

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`,
};

// ============================================
// USER PROFILE API
// ============================================

export async function getUserProfile(userId: string) {
  const response = await fetch(`${API_BASE}/users/${userId}`, { headers });
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error('Failed to fetch user profile');
  }
  return response.json();
}

export async function saveUserProfile(userId: string, userData: any) {
  const response = await fetch(`${API_BASE}/users/${userId}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(userData),
  });
  if (!response.ok) throw new Error('Failed to save user profile');
  return response.json();
}

// ============================================
// DONATION CENTERS API
// ============================================

export async function getDonationCenters() {
  const response = await fetch(`${API_BASE}/centers`, { headers });
  if (!response.ok) throw new Error('Failed to fetch donation centers');
  return response.json();
}

// ============================================
// APPOINTMENTS API
// ============================================

export async function getAppointments(userId: string) {
  const response = await fetch(`${API_BASE}/appointments/${userId}`, { headers });
  if (!response.ok) throw new Error('Failed to fetch appointments');
  return response.json();
}

export async function createAppointment(userId: string, appointmentData: any) {
  const response = await fetch(`${API_BASE}/appointments/${userId}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(appointmentData),
  });
  if (!response.ok) throw new Error('Failed to create appointment');
  return response.json();
}

export async function deleteAppointment(userId: string, appointmentId: string) {
  const response = await fetch(`${API_BASE}/appointments/${userId}/${appointmentId}`, {
    method: 'DELETE',
    headers,
  });
  if (!response.ok) throw new Error('Failed to delete appointment');
  return response.json();
}

// ============================================
// DONATIONS API
// ============================================

export async function getDonations(userId: string) {
  const response = await fetch(`${API_BASE}/donations/${userId}`, { headers });
  if (!response.ok) throw new Error('Failed to fetch donations');
  return response.json();
}

export async function createDonation(userId: string, donationData: any) {
  const response = await fetch(`${API_BASE}/donations/${userId}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(donationData),
  });
  if (!response.ok) throw new Error('Failed to create donation');
  return response.json();
}

// ============================================
// ACHIEVEMENTS API
// ============================================

export async function getAchievements(userId: string) {
  const response = await fetch(`${API_BASE}/achievements/${userId}`, { headers });
  if (!response.ok) throw new Error('Failed to fetch achievements');
  return response.json();
}

export async function updateStreak(userId: string) {
  const response = await fetch(`${API_BASE}/streak/${userId}`, {
    method: 'POST',
    headers,
  });
  if (!response.ok) throw new Error('Failed to update streak');
  return response.json();
}

// ============================================
// HEALTH CHECK
// ============================================

export async function healthCheck() {
  const response = await fetch(`${API_BASE}/health`, { headers });
  if (!response.ok) throw new Error('Health check failed');
  return response.json();
}
