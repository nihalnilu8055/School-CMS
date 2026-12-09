import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, Role, MenuItem, Page, NewsCategory, NewsItem, 
  Department, StaffMember, GalleryAlbum, GalleryItem, EventItem, 
  AcademicProgram, DownloadItem, BannerSlide, ContactMessage, 
  SiteSettings, SeoSettings, AuditLog, Notice, FrontendContent, SiteImageValue, SiteGalleryPhoto,
  ActivityFolder, ActivityFolderPhoto
} from '../types';
import { 
  INITIAL_SETTINGS, INITIAL_SEO, INITIAL_BANNERS, INITIAL_DEPARTMENTS, 
  INITIAL_STAFF, INITIAL_CATEGORIES, INITIAL_NEWS, INITIAL_EVENTS, 
  INITIAL_GALLERY_ALBUMS, INITIAL_GALLERY_ITEMS, INITIAL_PROGRAMS, 
  INITIAL_DOWNLOADS, INITIAL_MESSAGES, INITIAL_AUDIT_LOGS, INITIAL_USERS, 
  INITIAL_ROLES, INITIAL_PAGES, INITIAL_MENUS, INITIAL_NOTICES, INITIAL_CONTENT 
} from '../services/api';
import { buildInitialSiteGalleries, buildInitialSiteImages, SITE_IMAGE_PLACEMENTS } from '../data/siteImagePlacements';
import { INITIAL_ACTIVITY_FOLDERS } from '../data/activityFolders';
import {
  fetchActivityFolders,
  fetchNotices,
  fetchPublicContent,
  saveActivityFolders,
  saveNotices,
} from '../services/backend';
import {
  catalogScoreFolders,
  catalogScoreNotices,
  mergeActivityFolders,
  mergeNotices,
  sanitizeActivityFolders,
  sanitizeNotices,
} from '../utils/cmsSync';

const STORAGE_PREFIX = 'school_cms_v33_';

interface SiteContextType {
  settings: SiteSettings;
  seo: SeoSettings;
  banners: BannerSlide[];
  departments: Department[];
  staff: StaffMember[];
  newsCategories: NewsCategory[];
  news: NewsItem[];
  events: EventItem[];
  albums: GalleryAlbum[];
  galleryItems: GalleryItem[];
  programs: AcademicProgram[];
  downloads: DownloadItem[];
  messages: ContactMessage[];
  auditLogs: AuditLog[];
  users: User[];
  roles: Role[];
  pages: Page[];
  menus: MenuItem[];
  notices: Notice[];
  content: FrontendContent;
  siteImages: Record<string, SiteImageValue>;
  sitePhotoGalleries: Record<string, SiteGalleryPhoto[]>;
  activityFolders: ActivityFolder[];

  // CRUD Operations
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
  updateSeo: (newSeo: Partial<SeoSettings>) => void;
  updateSiteImage: (id: string, value: Partial<SiteImageValue> & { url?: string }) => void;
  addSiteGalleryPhoto: (galleryKey: string, photo: { url: string; caption?: string }) => void;
  updateSiteGalleryPhoto: (galleryKey: string, photoId: number, value: Partial<SiteGalleryPhoto>) => void;
  deleteSiteGalleryPhoto: (galleryKey: string, photoId: number) => void;
  addActivityFolder: (folder: Omit<ActivityFolder, 'id' | 'created_at' | 'photos'> & { photos?: ActivityFolderPhoto[] }) => void;
  updateActivityFolder: (id: number, folder: Partial<ActivityFolder>) => void;
  deleteActivityFolder: (id: number) => void;
  addActivityFolderPhoto: (folderId: number, photo: Omit<ActivityFolderPhoto, 'id'>) => void;
  updateActivityFolderPhoto: (folderId: number, photoId: number, photo: Partial<ActivityFolderPhoto>) => void;
  deleteActivityFolderPhoto: (folderId: number, photoId: number) => void;
  
  // Banners
  addBanner: (banner: Omit<BannerSlide, 'id'>) => void;
  updateBanner: (id: number, banner: Partial<BannerSlide>) => void;
  deleteBanner: (id: number) => void;

  // News
  addNews: (item: Omit<NewsItem, 'id' | 'created_at'>) => void;
  updateNews: (id: number, item: Partial<NewsItem>) => void;
  deleteNews: (id: number) => void;
  addNewsCategory: (cat: Omit<NewsCategory, 'id'>) => void;

  // Staff & Depts
  addStaff: (member: Omit<StaffMember, 'id'>) => void;
  updateStaff: (id: number, member: Partial<StaffMember>) => void;
  deleteStaff: (id: number) => void;
  addDepartment: (dept: Omit<Department, 'id'>) => void;
  updateDepartment: (id: number, dept: Partial<Department>) => void;
  deleteDepartment: (id: number) => void;

  // Gallery
  addAlbum: (album: Omit<GalleryAlbum, 'id' | 'created_at'>) => void;
  deleteAlbum: (id: number) => void;
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: number) => void;

  // Events
  addEvent: (event: Omit<EventItem, 'id'>) => void;
  updateEvent: (id: number, event: Partial<EventItem>) => void;
  deleteEvent: (id: number) => void;

  // Academics & Downloads
  addProgram: (prog: Omit<AcademicProgram, 'id'>) => void;
  updateProgram: (id: number, prog: Partial<AcademicProgram>) => void;
  deleteProgram: (id: number) => void;
  addDownload: (dl: Omit<DownloadItem, 'id' | 'downloads_count' | 'created_at'>) => void;
  deleteDownload: (id: number) => void;

  // Contact Form
  submitContactForm: (msg: Omit<ContactMessage, 'id' | 'reply_status' | 'created_at'>) => void;
  updateMessageStatus: (id: number, status: 'pending' | 'replied' | 'archived', notes?: string) => void;
  deleteMessage: (id: number) => void;

  // Pages & Menus
  addPage: (page: Omit<Page, 'id' | 'updated_at'>) => void;
  updatePage: (id: number, page: Partial<Page>) => void;
  deletePage: (id: number) => void;

  addMenu: (menu: Omit<MenuItem, 'id'>) => void;
  updateMenu: (id: number, menu: Partial<MenuItem>) => void;
  deleteMenu: (id: number) => void;
  updateContent: (content: Partial<FrontendContent>) => void;

  // Users & Roles
  addUser: (user: Omit<User, 'id' | 'created_at'>) => void;
  updateUser: (id: number, user: Partial<User>) => void;
  deleteUser: (id: number) => void;

  addNotice: (notice: Omit<Notice, 'id' | 'created_at'>) => void;
  updateNotice: (id: number, notice: Partial<Notice>) => void;
  deleteNotice: (id: number) => void;

  // Audit Logs
  logAction: (action: string, module: string, details: string) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Helper to init state with localStorage persistence
  const usePersistentState = <T,>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
    const [state, setState] = useState<T>(() => {
      const saved = localStorage.getItem(`${STORAGE_PREFIX}${key}`)
        ?? localStorage.getItem(`school_cms_v32_${key}`)
        ?? localStorage.getItem(`school_cms_v31_${key}`)
        ?? localStorage.getItem(`school_cms_v30_${key}`)
        ?? localStorage.getItem(`school_cms_v29_${key}`);
      if (!saved) return initial;
      try {
        return JSON.parse(saved) as T;
      } catch {
        return initial;
      }
    });

    useEffect(() => {
      localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(state));
    }, [key, state]);

    return [state, setState];
  };

  const [settings, setSettings] = usePersistentState<SiteSettings>('settings', INITIAL_SETTINGS);

  // Keep public office hours aligned with the current school desk schedule.
  useEffect(() => {
    const hours = settings.working_hours || '';
    if (!hours.includes('1:30 PM') || hours.includes('Friday') || hours.includes('3:00 PM')) {
      setSettings((prev) => ({ ...prev, working_hours: INITIAL_SETTINGS.working_hours }));
    }
  }, []);
  const [seo, setSeo] = usePersistentState<SeoSettings>('seo', INITIAL_SEO);
  const [banners, setBanners] = usePersistentState<BannerSlide[]>('banners', INITIAL_BANNERS);
  const [departments, setDepartments] = usePersistentState<Department[]>('departments', INITIAL_DEPARTMENTS);
  const [staff, setStaff] = usePersistentState<StaffMember[]>('staff', INITIAL_STAFF);
  const [newsCategories, setNewsCategories] = usePersistentState<NewsCategory[]>('news_categories', INITIAL_CATEGORIES);
  const [news, setNews] = usePersistentState<NewsItem[]>('news', INITIAL_NEWS);
  const [events, setEvents] = usePersistentState<EventItem[]>('events', INITIAL_EVENTS);
  const [albums, setAlbums] = usePersistentState<GalleryAlbum[]>('albums', INITIAL_GALLERY_ALBUMS);
  const [galleryItems, setGalleryItems] = usePersistentState<GalleryItem[]>('gallery_items', INITIAL_GALLERY_ITEMS);
  const [programs, setPrograms] = usePersistentState<AcademicProgram[]>('programs', INITIAL_PROGRAMS);
  const [downloads, setDownloads] = usePersistentState<DownloadItem[]>('downloads', INITIAL_DOWNLOADS);
  const [messages, setMessages] = usePersistentState<ContactMessage[]>('messages', INITIAL_MESSAGES);
  const [auditLogs, setAuditLogs] = usePersistentState<AuditLog[]>('audit_logs', INITIAL_AUDIT_LOGS);
  const [users, setUsers] = usePersistentState<User[]>('users', INITIAL_USERS);
  const [roles] = usePersistentState<Role[]>('roles', INITIAL_ROLES);
  const [pages, setPages] = usePersistentState<Page[]>('pages', INITIAL_PAGES);
  const [menus, setMenus] = usePersistentState<MenuItem[]>('menus', INITIAL_MENUS);
  const [notices, setNoticesRaw] = usePersistentState<Notice[]>('notices', INITIAL_NOTICES);
  const [content, setContent] = usePersistentState<FrontendContent>('frontend_content', INITIAL_CONTENT);
  const [siteImages, setSiteImages] = usePersistentState<Record<string, SiteImageValue>>(
    'site_images',
    buildInitialSiteImages()
  );
  const [sitePhotoGalleries, setSitePhotoGalleries] = usePersistentState<Record<string, SiteGalleryPhoto[]>>(
    'site_photo_galleries',
    buildInitialSiteGalleries()
  );
  const [activityFolders, setActivityFoldersRaw] = usePersistentState<ActivityFolder[]>(
    'activity_folders',
    INITIAL_ACTIVITY_FOLDERS
  );
  const [activityFoldersReady, setActivityFoldersReady] = useState(false);
  const [noticesReady, setNoticesReady] = useState(false);

  const setActivityFolders: React.Dispatch<React.SetStateAction<ActivityFolder[]>> = (value) => {
    setActivityFoldersRaw((prev) => {
      const next = typeof value === 'function' ? value(prev) : value;
      return sanitizeActivityFolders(next);
    });
  };

  const setNotices: React.Dispatch<React.SetStateAction<Notice[]>> = (value) => {
    setNoticesRaw((prev) => {
      const next = typeof value === 'function' ? value(prev) : value;
      return sanitizeNotices(next);
    });
  };

  useEffect(() => {
    setActivityFoldersRaw((prev) => sanitizeActivityFolders(prev));
    setNoticesRaw((prev) => sanitizeNotices(prev));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const remote = await fetchActivityFolders();
        if (cancelled) return;
        setActivityFoldersRaw((local) => {
          const merged = sanitizeActivityFolders(
            mergeActivityFolders(sanitizeActivityFolders(local), sanitizeActivityFolders(remote || []))
          );
          if (catalogScoreFolders(merged) > catalogScoreFolders(remote || [])) {
            void saveActivityFolders(merged);
          }
          return merged;
        });
      } catch {
        /* Keep local folders if the API is offline. */
      } finally {
        if (!cancelled) setActivityFoldersReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const remote = await fetchNotices();
        if (cancelled) return;
        setNoticesRaw((local) => {
          const merged = sanitizeNotices(
            mergeNotices(sanitizeNotices(local), sanitizeNotices(remote || []))
          );
          if (catalogScoreNotices(merged) > catalogScoreNotices(remote || [])) {
            void saveNotices(merged);
          }
          return merged;
        });
      } catch {
        /* Keep local notices if the API is offline. */
      } finally {
        if (!cancelled) setNoticesReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!activityFoldersReady) return;
    const durable = sanitizeActivityFolders(activityFolders);
    const timer = window.setTimeout(() => {
      void saveActivityFolders(durable).then((ok) => {
        if (!ok) {
          console.warn('[CMS] Could not publish activity folders to server. Check /data write permissions.');
        }
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [activityFolders, activityFoldersReady]);

  useEffect(() => {
    if (!noticesReady) return;
    const durable = sanitizeNotices(notices);
    const timer = window.setTimeout(() => {
      void saveNotices(durable).then((ok) => {
        if (!ok) {
          console.warn('[CMS] Could not publish notices to server. Check /data write permissions.');
        }
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [notices, noticesReady]);

  useEffect(() => {
    setPages((prev) => {
      const bySlug = new Map(prev.map((page) => [page.slug, page]));
      let changed = false;
      let maxId = prev.length > 0 ? Math.max(...prev.map((page) => page.id)) : 0;
      const next = [...prev];

      INITIAL_PAGES.forEach((seed) => {
        const existing = bySlug.get(seed.slug);
        if (!existing) {
          maxId += 1;
          next.push({ ...seed, id: maxId });
          changed = true;
          return;
        }
        const isStub = !existing.intro && (!existing.content || existing.content.length < 220);
        if (isStub) {
          const index = next.findIndex((page) => page.id === existing.id);
          next[index] = { ...existing, ...seed, id: existing.id };
          changed = true;
        }
      });

      return changed ? next : prev;
    });
    setMenus((prev) => {
      if (prev.some((item) => item.parent_id)) return prev;
      return INITIAL_MENUS;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchPublicContent()
      .then((data) => {
        if (cancelled || !data) return;
        if (data.departments?.length) setDepartments(data.departments);
        if (data.staff?.length) setStaff(data.staff);
        if (data.newsCategories?.length) setNewsCategories(data.newsCategories);
        if (data.news?.length) setNews(data.news);
        if (data.events?.length) setEvents(data.events);
        if (data.albums?.length) setAlbums(data.albums);
        if (data.galleryItems?.length) setGalleryItems(data.galleryItems);
        if (data.programs?.length) setPrograms(data.programs);
        if (data.downloads?.length) setDownloads(data.downloads);
      })
      .catch(() => {
        /* Keep local CMS data if the API is offline. */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const logAction = (action: string, module: string, details: string) => {
    const newLog: AuditLog = {
      id: Date.now(),
      user_name: "Alexander Wright",
      action,
      module,
      details,
      ip_address: "127.0.0.1",
      created_at: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Site & SEO
  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    logAction('UPDATE_SETTINGS', 'Site Settings', 'Updated general site information & social links');
  };

  const updateSeo = (newSeo: Partial<SeoSettings>) => {
    setSeo(prev => ({ ...prev, ...newSeo }));
    logAction('UPDATE_SEO', 'SEO Settings', 'Updated meta tags, OG image & robots.txt');
  };

  // Banners
  const addBanner = (banner: Omit<BannerSlide, 'id'>) => {
    const newId = banners.length > 0 ? Math.max(...banners.map(b => b.id)) + 1 : 1;
    setBanners(prev => [...prev, { id: newId, ...banner }]);
    logAction('CREATE_BANNER', 'Banners', `Added hero slide: ${banner.title}`);
  };

  const updateBanner = (id: number, banner: Partial<BannerSlide>) => {
    setBanners(prev => prev.map(b => b.id === id ? { ...b, ...banner } : b));
    logAction('UPDATE_BANNER', 'Banners', `Updated hero slide #${id}`);
  };

  const deleteBanner = (id: number) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    logAction('DELETE_BANNER', 'Banners', `Deleted hero slide #${id}`);
  };

  // News
  const addNews = (item: Omit<NewsItem, 'id' | 'created_at'>) => {
    const newId = news.length > 0 ? Math.max(...news.map(n => n.id)) + 1 : 1;
    const newItem: NewsItem = {
      ...item,
      id: newId,
      created_at: new Date().toISOString()
    };
    setNews(prev => [newItem, ...prev]);
    logAction('CREATE_NEWS', 'News', `Published article: ${item.title}`);
  };

  const updateNews = (id: number, item: Partial<NewsItem>) => {
    setNews(prev => prev.map(n => n.id === id ? { ...n, ...item } : n));
    logAction('UPDATE_NEWS', 'News', `Updated article #${id}`);
  };

  const deleteNews = (id: number) => {
    setNews(prev => prev.filter(n => n.id !== id));
    logAction('DELETE_NEWS', 'News', `Deleted news article #${id}`);
  };

  const addNewsCategory = (cat: Omit<NewsCategory, 'id'>) => {
    const newId = newsCategories.length > 0 ? Math.max(...newsCategories.map(c => c.id)) + 1 : 1;
    setNewsCategories(prev => [...prev, { id: newId, ...cat }]);
  };

  // Staff
  const addStaff = (member: Omit<StaffMember, 'id'>) => {
    const newId = staff.length > 0 ? Math.max(...staff.map(s => s.id)) + 1 : 1;
    setStaff(prev => [...prev, { id: newId, ...member }]);
    logAction('CREATE_STAFF', 'Staff', `Added faculty member: ${member.name}`);
  };

  const updateStaff = (id: number, member: Partial<StaffMember>) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, ...member } : s));
    logAction('UPDATE_STAFF', 'Staff', `Updated staff profile #${id}`);
  };

  const deleteStaff = (id: number) => {
    setStaff(prev => prev.filter(s => s.id !== id));
    logAction('DELETE_STAFF', 'Staff', `Removed staff member #${id}`);
  };

  const addDepartment = (dept: Omit<Department, 'id'>) => {
    const newId = departments.length > 0 ? Math.max(...departments.map(d => d.id)) + 1 : 1;
    setDepartments(prev => [...prev, { id: newId, ...dept }]);
  };

  const updateDepartment = (id: number, dept: Partial<Department>) => {
    setDepartments(prev => prev.map(d => d.id === id ? { ...d, ...dept } : d));
  };

  const deleteDepartment = (id: number) => {
    setDepartments(prev => prev.filter(d => d.id !== id));
  };

  // Gallery
  const addAlbum = (album: Omit<GalleryAlbum, 'id' | 'created_at'>) => {
    const newId = albums.length > 0 ? Math.max(...albums.map(a => a.id)) + 1 : 1;
    setAlbums(prev => [...prev, { id: newId, ...album, created_at: new Date().toISOString() }]);
    logAction('CREATE_ALBUM', 'Gallery', `Created gallery album: ${album.title}`);
  };

  const deleteAlbum = (id: number) => {
    setAlbums(prev => prev.filter(a => a.id !== id));
    setGalleryItems(prev => prev.filter(item => item.album_id !== id));
    logAction('DELETE_ALBUM', 'Gallery', `Deleted gallery album #${id}`);
  };

  const addGalleryItem = (item: Omit<GalleryItem, 'id'>) => {
    const newId = galleryItems.length > 0 ? Math.max(...galleryItems.map(g => g.id)) + 1 : 1;
    setGalleryItems(prev => [...prev, { id: newId, ...item }]);
    logAction('ADD_GALLERY_ITEM', 'Gallery', `Added item to album #${item.album_id}`);
  };

  const deleteGalleryItem = (id: number) => {
    setGalleryItems(prev => prev.filter(g => g.id !== id));
  };

  // Events
  const addEvent = (event: Omit<EventItem, 'id'>) => {
    const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
    setEvents(prev => [...prev, { id: newId, ...event }]);
    logAction('CREATE_EVENT', 'Events', `Created school event: ${event.title}`);
  };

  const updateEvent = (id: number, event: Partial<EventItem>) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...event } : e));
    logAction('UPDATE_EVENT', 'Events', `Updated event #${id}`);
  };

  const deleteEvent = (id: number) => {
    setEvents(prev => prev.filter(e => e.id !== id));
    logAction('DELETE_EVENT', 'Events', `Deleted event #${id}`);
  };

  // Academics & Downloads
  const addProgram = (prog: Omit<AcademicProgram, 'id'>) => {
    const newId = programs.length > 0 ? Math.max(...programs.map(p => p.id)) + 1 : 1;
    setPrograms(prev => [...prev, { id: newId, ...prog }]);
  };

  const updateProgram = (id: number, prog: Partial<AcademicProgram>) => {
    setPrograms(prev => prev.map(p => p.id === id ? { ...p, ...prog } : p));
  };

  const deleteProgram = (id: number) => {
    setPrograms(prev => prev.filter(p => p.id !== id));
  };

  const addDownload = (dl: Omit<DownloadItem, 'id' | 'downloads_count' | 'created_at'>) => {
    const newId = downloads.length > 0 ? Math.max(...downloads.map(d => d.id)) + 1 : 1;
    setDownloads(prev => [...prev, { id: newId, ...dl, downloads_count: 0, created_at: new Date().toISOString().split('T')[0] }]);
    logAction('ADD_DOWNLOAD', 'Downloads', `Uploaded document: ${dl.title}`);
  };

  const deleteDownload = (id: number) => {
    setDownloads(prev => prev.filter(d => d.id !== id));
    logAction('DELETE_DOWNLOAD', 'Downloads', `Deleted file #${id}`);
  };

  // Contact
  const submitContactForm = (msg: Omit<ContactMessage, 'id' | 'reply_status' | 'created_at'>) => {
    const newId = messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1;
    setMessages(prev => [{
      id: newId,
      ...msg,
      reply_status: 'pending',
      created_at: new Date().toISOString()
    }, ...prev]);
  };

  const updateMessageStatus = (id: number, status: 'pending' | 'replied' | 'archived', notes?: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, reply_status: status, admin_notes: notes ?? m.admin_notes } : m));
    logAction('UPDATE_MESSAGE', 'Contact Messages', `Updated status of message #${id} to ${status}`);
  };

  const deleteMessage = (id: number) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  // Pages & Menus
  const addPage = (page: Omit<Page, 'id' | 'updated_at'>) => {
    const newId = pages.length > 0 ? Math.max(...pages.map(p => p.id)) + 1 : 1;
    setPages(prev => [...prev, { id: newId, ...page, updated_at: new Date().toISOString().split('T')[0] }]);
  };

  const updatePage = (id: number, page: Partial<Page>) => {
    setPages(prev => prev.map(p => p.id === id ? { ...p, ...page, updated_at: new Date().toISOString().split('T')[0] } : p));
  };

  const deletePage = (id: number) => {
    setPages(prev => prev.filter(p => p.id !== id));
  };

  const addMenu = (menu: Omit<MenuItem, 'id'>) => {
    const newId = menus.length > 0 ? Math.max(...menus.map(m => m.id)) + 1 : 1;
    setMenus(prev => [...prev, { id: newId, ...menu }]);
  };

  const updateMenu = (id: number, menu: Partial<MenuItem>) => {
    setMenus(prev => prev.map(m => m.id === id ? { ...m, ...menu } : m));
  };

  const deleteMenu = (id: number) => {
    setMenus(prev => prev.filter(m => m.id !== id && m.parent_id !== id));
  };

  const updateContent = (next: Partial<FrontendContent>) => {
    setContent(prev => ({ ...prev, ...next }));
    logAction('UPDATE_CONTENT', 'Frontend Content', 'Updated public website copy and homepage sections');
  };

  const updateSiteImage = (id: string, value: Partial<SiteImageValue> & { url?: string }) => {
    const placement = SITE_IMAGE_PLACEMENTS.find((item) => item.id === id);
    setSiteImages((prev) => ({
      ...prev,
      [id]: {
        url: value.url ?? prev[id]?.url ?? placement?.defaultUrl ?? '',
        caption: value.caption ?? prev[id]?.caption ?? placement?.defaultCaption ?? '',
        updated_at: new Date().toISOString(),
      },
    }));

    if (placement?.sync === 'logo' && value.url) {
      setSettings((prev) => ({ ...prev, logo_url: value.url!, favicon_url: value.url! }));
    }
    if (placement?.sync === 'about_banner' && value.url) {
      setContent((prev) => ({ ...prev, about_banner_image: value.url! }));
    }

    logAction('UPDATE_SITE_IMAGE', 'Site Photos', `Updated photo: ${placement?.label || id}`);
  };

  const addSiteGalleryPhoto = (galleryKey: string, photo: { url: string; caption?: string }) => {
    setSitePhotoGalleries((prev) => {
      const list = prev[galleryKey] || [];
      const nextId = list.length > 0 ? Math.max(...list.map((item) => item.id)) + 1 : 1;
      return {
        ...prev,
        [galleryKey]: [
          ...list,
          {
            id: nextId,
            url: photo.url,
            caption: photo.caption || '',
            updated_at: new Date().toISOString(),
          },
        ],
      };
    });
    logAction('CREATE_SITE_GALLERY_PHOTO', 'Site Photos', `Added photo to ${galleryKey}`);
  };

  const updateSiteGalleryPhoto = (galleryKey: string, photoId: number, value: Partial<SiteGalleryPhoto>) => {
    setSitePhotoGalleries((prev) => ({
      ...prev,
      [galleryKey]: (prev[galleryKey] || []).map((item) =>
        item.id === photoId
          ? { ...item, ...value, updated_at: new Date().toISOString() }
          : item
      ),
    }));
    logAction('UPDATE_SITE_GALLERY_PHOTO', 'Site Photos', `Updated photo #${photoId} in ${galleryKey}`);
  };

  const deleteSiteGalleryPhoto = (galleryKey: string, photoId: number) => {
    setSitePhotoGalleries((prev) => ({
      ...prev,
      [galleryKey]: (prev[galleryKey] || []).filter((item) => item.id !== photoId),
    }));
    logAction('DELETE_SITE_GALLERY_PHOTO', 'Site Photos', `Deleted photo #${photoId} from ${galleryKey}`);
  };

  const slugify = (value: string) =>
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `folder-${Date.now()}`;

  const addActivityFolder = (
    folder: Omit<ActivityFolder, 'id' | 'created_at' | 'photos'> & { photos?: ActivityFolderPhoto[] }
  ) => {
    const newId = activityFolders.length > 0 ? Math.max(...activityFolders.map((item) => item.id)) + 1 : 1;
    const photos = (folder.photos || []).map((photo, index) => ({
      ...photo,
      id: photo.id || index + 1,
    }));
    setActivityFolders((prev) => [
      {
        ...folder,
        id: newId,
        slug: folder.slug || slugify(folder.title),
        cover_image: folder.cover_image || photos[0]?.url || '',
        photos,
        created_at: new Date().toISOString(),
      },
      ...prev,
    ]);
    logAction('CREATE_ACTIVITY_FOLDER', 'Activity Folders', `Created folder: ${folder.title}`);
  };

  const updateActivityFolder = (id: number, folder: Partial<ActivityFolder>) => {
    setActivityFolders((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...folder } : item))
    );
    logAction('UPDATE_ACTIVITY_FOLDER', 'Activity Folders', `Updated folder #${id}`);
  };

  const deleteActivityFolder = (id: number) => {
    setActivityFolders((prev) => prev.filter((item) => item.id !== id));
    logAction('DELETE_ACTIVITY_FOLDER', 'Activity Folders', `Deleted folder #${id}`);
  };

  const addActivityFolderPhoto = (folderId: number, photo: Omit<ActivityFolderPhoto, 'id'>) => {
    setActivityFolders((prev) =>
      prev.map((folder) => {
        if (folder.id !== folderId) return folder;
        const nextId = folder.photos.length > 0 ? Math.max(...folder.photos.map((item) => item.id)) + 1 : 1;
        const photos = [...folder.photos, { id: nextId, ...photo }];
        return {
          ...folder,
          photos,
          cover_image: folder.cover_image || photo.url,
        };
      })
    );
    logAction('CREATE_ACTIVITY_PHOTO', 'Activity Folders', `Added photo to folder #${folderId}`);
  };

  const updateActivityFolderPhoto = (folderId: number, photoId: number, photo: Partial<ActivityFolderPhoto>) => {
    setActivityFolders((prev) =>
      prev.map((folder) => {
        if (folder.id !== folderId) return folder;
        return {
          ...folder,
          photos: folder.photos.map((item) => (item.id === photoId ? { ...item, ...photo } : item)),
        };
      })
    );
    logAction('UPDATE_ACTIVITY_PHOTO', 'Activity Folders', `Updated photo #${photoId} in folder #${folderId}`);
  };

  const deleteActivityFolderPhoto = (folderId: number, photoId: number) => {
    setActivityFolders((prev) =>
      prev.map((folder) => {
        if (folder.id !== folderId) return folder;
        const photos = folder.photos.filter((item) => item.id !== photoId);
        return {
          ...folder,
          photos,
          cover_image: folder.cover_image && photos.some((p) => p.url === folder.cover_image)
            ? folder.cover_image
            : photos[0]?.url || '',
        };
      })
    );
    logAction('DELETE_ACTIVITY_PHOTO', 'Activity Folders', `Deleted photo #${photoId} from folder #${folderId}`);
  };

  // Users
  const addUser = (user: Omit<User, 'id' | 'created_at'>) => {
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    setUsers(prev => [...prev, { id: newId, ...user, created_at: new Date().toISOString() }]);
    logAction('CREATE_USER', 'User Management', `Created user account: ${user.email}`);
  };

  const updateUser = (id: number, user: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...user } : u));
    logAction('UPDATE_USER', 'User Management', `Updated user account #${id}`);
  };

  const deleteUser = (id: number) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    logAction('DELETE_USER', 'User Management', `Deleted user account #${id}`);
  };

  const addNotice = (notice: Omit<Notice, 'id' | 'created_at'>) => {
    const newId = notices.length > 0 ? Math.max(...notices.map(n => n.id)) + 1 : 1;
    setNotices(prev => [...prev, { id: newId, ...notice, created_at: new Date().toISOString() }]);
    logAction('CREATE_NOTICE', 'Notices', `Created notice: ${notice.title}`);
  };

  const updateNotice = (id: number, notice: Partial<Notice>) => {
    setNotices(prev => prev.map(n => n.id === id ? { ...n, ...notice } : n));
    logAction('UPDATE_NOTICE', 'Notices', `Updated notice #${id}`);
  };

  const deleteNotice = (id: number) => {
    setNotices(prev => prev.filter(n => n.id !== id));
    logAction('DELETE_NOTICE', 'Notices', `Deleted notice #${id}`);
  };

  return (
    <SiteContext.Provider value={{
      settings, seo, banners, departments, staff, newsCategories, news, events,
      albums, galleryItems, programs, downloads, messages, auditLogs, users, roles, pages, menus, notices, content, siteImages, sitePhotoGalleries, activityFolders,
      updateSettings, updateSeo, updateSiteImage, addSiteGalleryPhoto, updateSiteGalleryPhoto, deleteSiteGalleryPhoto,
      addActivityFolder, updateActivityFolder, deleteActivityFolder, addActivityFolderPhoto, updateActivityFolderPhoto, deleteActivityFolderPhoto,
      addBanner, updateBanner, deleteBanner, addNews, updateNews, deleteNews, addNewsCategory,
      addStaff, updateStaff, deleteStaff, addDepartment, updateDepartment, deleteDepartment, addAlbum, deleteAlbum, addGalleryItem, deleteGalleryItem,
      addEvent, updateEvent, deleteEvent, addProgram, updateProgram, deleteProgram, addDownload, deleteDownload,
      submitContactForm, updateMessageStatus, deleteMessage, addPage, updatePage, deletePage, addMenu, updateMenu, deleteMenu, updateContent,
      addUser, updateUser, deleteUser, addNotice, updateNotice, deleteNotice, logAction
    }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error('useSite must be used within a SiteProvider');
  return context;
};
