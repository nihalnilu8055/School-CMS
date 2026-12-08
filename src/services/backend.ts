import { ActivityFolder, Notice } from '../types';

async function fetchJsonArray<T>(endpoints: string[]): Promise<T[] | null> {
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, { cache: 'no-store' });
      const type = response.headers.get('content-type') || '';
      if (!response.ok || !type.includes('application/json')) continue;
      const data = await response.json();
      if (Array.isArray(data)) return data as T[];
    } catch {
      /* try next */
    }
  }
  return null;
}

async function saveJsonArray(endpoints: string[], payload: unknown[]): Promise<boolean> {
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const type = response.headers.get('content-type') || '';
      if (!response.ok || !type.includes('application/json')) continue;
      const data = await response.json();
      if (data?.success) return true;
    } catch {
      /* try next */
    }
  }
  return false;
}

export async function fetchPublicContent() {
  try {
    const response = await fetch('/api/public/content');
    const type = response.headers.get('content-type') || '';
    if (!response.ok || !type.includes('application/json')) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export async function fetchActivityFolders(): Promise<ActivityFolder[] | null> {
  return fetchJsonArray<ActivityFolder>([
    '/api/public/activity-folders',
    '/api/activity-folders.php',
    '/data/activity-folders.json',
  ]);
}

export async function saveActivityFolders(folders: ActivityFolder[]): Promise<boolean> {
  return saveJsonArray(
    ['/api/admin/activity-folders', '/api/activity-folders.php'],
    folders
  );
}

export async function fetchNotices(): Promise<Notice[] | null> {
  return fetchJsonArray<Notice>([
    '/api/public/notices',
    '/api/notices.php',
    '/data/notices.json',
  ]);
}

export async function saveNotices(notices: Notice[]): Promise<boolean> {
  return saveJsonArray(['/api/admin/notices', '/api/notices.php'], notices);
}
