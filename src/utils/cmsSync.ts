import { ActivityFolder, Notice } from '../types';

const durableUrl = (url?: string) => {
  if (!url || url.startsWith('data:') || url === '#') return '';
  return url;
};

export const sanitizeActivityFolders = (folders: ActivityFolder[]): ActivityFolder[] =>
  folders.map((folder) => ({
    ...folder,
    cover_image: durableUrl(folder.cover_image) || durableUrl(folder.photos?.[0]?.url) || '',
    photos: (folder.photos || [])
      .map((photo) => ({ ...photo, url: durableUrl(photo.url) }))
      .filter((photo) => Boolean(photo.url)),
  }));

export const sanitizeNotices = (items: Notice[]): Notice[] =>
  items.map((notice) => ({
    ...notice,
    attachment_url: durableUrl(notice.attachment_url) || durableUrl(notice.file_url) || notice.attachment_url,
    file_url: durableUrl(notice.file_url) || durableUrl(notice.attachment_url) || notice.file_url,
  }));

const folderKey = (folder: ActivityFolder) =>
  `${folder.stage}:${(folder.slug || folder.title || '').toLowerCase().trim()}`;

const folderScore = (folder: ActivityFolder) =>
  (folder.photos?.length || 0) * 1000 +
  (folder.is_published ? 10 : 0) +
  (folder.cover_image ? 1 : 0);

/** Union local + remote folders so seed never deletes admin uploads. */
export function mergeActivityFolders(
  local: ActivityFolder[],
  remote: ActivityFolder[]
): ActivityFolder[] {
  const byKey = new Map<string, ActivityFolder>();
  const byId = new Map<number, ActivityFolder>();

  const consider = (folder: ActivityFolder) => {
    const key = folderKey(folder);
    const existing = byId.get(folder.id) || byKey.get(key);
    if (!existing) {
      byId.set(folder.id, folder);
      byKey.set(key, folder);
      return;
    }
    const pick =
      folderScore(folder) > folderScore(existing)
        ? folder
        : folderScore(folder) < folderScore(existing)
          ? existing
          : (folder.created_at || '') >= (existing.created_at || '')
            ? folder
            : existing;

    byId.delete(existing.id);
    byKey.delete(folderKey(existing));
    byId.set(pick.id, pick);
    byKey.set(folderKey(pick), pick);
  };

  // Remote first, then local — local wins ties via >= created_at / score.
  remote.forEach(consider);
  local.forEach(consider);

  return [...byId.values()].sort((a, b) => (b.event_date || '').localeCompare(a.event_date || ''));
}

const noticeScore = (notice: Notice) => {
  const hasFile = Boolean(durableUrl(notice.attachment_url) || durableUrl(notice.file_url));
  return (hasFile ? 100 : 0) + (notice.is_pinned ? 10 : 0) + (notice.status === 'published' ? 5 : 0);
};

/** Union local + remote notices so laptop-only drafts are not lost, and server copies reach every device. */
export function mergeNotices(local: Notice[], remote: Notice[]): Notice[] {
  const byId = new Map<number, Notice>();
  const byTitle = new Map<string, Notice>();

  const consider = (notice: Notice) => {
    const titleKey = `${(notice.title || '').toLowerCase().trim()}|${notice.release_date || notice.date || ''}`;
    const existing = byId.get(notice.id) || byTitle.get(titleKey);
    if (!existing) {
      byId.set(notice.id, notice);
      byTitle.set(titleKey, notice);
      return;
    }
    const pick =
      noticeScore(notice) > noticeScore(existing)
        ? notice
        : noticeScore(notice) < noticeScore(existing)
          ? existing
          : (notice.created_at || '') >= (existing.created_at || '')
            ? notice
            : existing;

    byId.delete(existing.id);
    byTitle.delete(`${(existing.title || '').toLowerCase().trim()}|${existing.release_date || existing.date || ''}`);
    byId.set(pick.id, pick);
    byTitle.set(`${(pick.title || '').toLowerCase().trim()}|${pick.release_date || pick.date || ''}`, pick);
  };

  remote.forEach(consider);
  local.forEach(consider);

  return [...byId.values()].sort(
    (a, b) => Number(b.is_pinned) - Number(a.is_pinned) || (b.release_date || '').localeCompare(a.release_date || '')
  );
}

export const catalogScoreFolders = (folders: ActivityFolder[]) =>
  folders.reduce((sum, folder) => sum + 1 + (folder.photos?.length || 0), 0);

export const catalogScoreNotices = (items: Notice[]) =>
  items.reduce((sum, notice) => sum + 1 + (durableUrl(notice.attachment_url) || durableUrl(notice.file_url) ? 1 : 0), 0);
