import { Bell, X, Search, User, Menu, CheckCheck, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useNavigate } from 'react-router';
import logoUrl from '../../imports/social_fakt_fav.jpg';
import { useNotifications, notifIcon } from '../lib/notifications';
import { useT } from '../lib/i18n';
import { THEME_COLOR } from '../lib/pwa';
import { LangSwitcher } from './LangSwitcher';

// Surface crème du header ; le fond blanc du JPG du logo s'y fond (multiply).
const HEADER_SURFACE = '#FCF6EC';

interface Props {
  title?: string;
  showAlert?: boolean;
  onOpenSearch?: () => void;
  onOpenProfile?: () => void;
  onOpenMenu?: () => void;
}

/** Logo du header et sa signature. */
function HeaderBrand() {
  return (
    <span className="flex flex-col items-end gap-1">
      <img
        src={logoUrl}
        alt="IPPOO Social Fakts"
        draggable={false}
        className="h-[30px] sm:h-8 w-auto rounded-none select-none object-contain mix-blend-multiply"
      />
      <span
        className="sf-masthead-signature text-[9px] sm:text-[10px] leading-none tracking-[0.08em] text-[#6E685F] whitespace-nowrap"
        style={{ fontFamily: 'var(--ff-mono)' }}
      >
        by APTDC-Z-UP.2/TDO
      </span>
    </span>
  );
}

export function AppHeader({ title, onOpenSearch, onOpenProfile, onOpenMenu }: Props) {
  const [notifOpen, setNotifOpen] = useState(false);
  const { items: notifications, unread, markRead, markAllRead } = useNotifications();
  const t = useT();
  const navigate = useNavigate();

  // Le header est toujours sur fond crème opaque : on force les icônes en
  // sombre pour rester lisibles, y compris en mode sombre (cf. theme.css).
  const iconBtn: React.CSSProperties = {
    width: 36, height: 36, borderRadius: 9999,
    background: 'transparent', color: '#1a1a1a',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  };

  return (
    <header
      className="sf-masthead sticky top-0 z-40"
      style={{ background: HEADER_SURFACE, paddingTop: 'env(safe-area-inset-top)' }}
    >
      {/* Filets haut et bas du header, à la couleur de la PWA (theme_color du manifest) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 h-[3px] z-10"
        style={{ top: 'calc(env(safe-area-inset-top) + 3px)', backgroundColor: THEME_COLOR }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[3px] z-10"
        style={{ backgroundColor: THEME_COLOR }}
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 sm:gap-6 h-[72px] lg:h-[80px]">
        <div className="flex items-center gap-6 h-full min-w-0">
          <Link to="/" className="shrink-0" aria-label={`IPPOO Social Fakts by APTDC-Z-UP.2/TDO · ${t('nav.home')}`}>
            <HeaderBrand />
          </Link>
          {/* Rubrique courante, soulignée sur le filet bas (masquée sur mobile, faute de place) */}
          {title && (
            <span className="relative hidden sm:flex items-center h-full min-w-0">
              <span
                className="sf-masthead-title truncate text-[11px] uppercase tracking-[0.14em] text-[#0B0F14]"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
              >
                {title}
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-[6px] h-[3px]" style={{ backgroundColor: THEME_COLOR }} />
            </span>
          )}
        </div>
        <div className="sf-masthead-actions flex items-center gap-1 flex-shrink-0">
          {onOpenProfile && (
            <button
              onClick={onOpenProfile}
              style={iconBtn}
              aria-label={t('common.profile')}
            >
              <User size={18} />
            </button>
          )}
          {onOpenMenu && (
            <button onClick={onOpenMenu} style={iconBtn} aria-label={t('header.menu')}>
              <Menu size={18} />
            </button>
          )}
          {onOpenSearch && (
            <button onClick={onOpenSearch} style={iconBtn} aria-label={t('common.search')}>
              <Search size={18} />
            </button>
          )}
          <LangSwitcher />
          <button onClick={() => setNotifOpen((v) => !v)} style={{ ...iconBtn, position: 'relative' }} aria-label={t('header.notifs')}>
            <Bell size={18} />
            {unread > 0 && (
              <span
                className="absolute -top-0.5 -right-0.5 flex items-center justify-center"
                style={{
                  minWidth: 16, height: 16, padding: '0 4px',
                  background: 'var(--x-blue, #1D9BF0)', color: '#fff',
                  borderRadius: 9999,
                  fontFamily: 'Inter, sans-serif', fontSize: '0.62rem', fontWeight: 800,
                }}
              >
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {notifOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setNotifOpen(false)} className="fixed inset-0 z-30" style={{ background: 'rgba(0,0,0,0.4)' }} />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full right-3 mt-2 w-80 max-w-[calc(100vw-1.5rem)] z-40"
              style={{ background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 16, boxShadow: '0 12px 32px rgba(0,0,0,0.4)' }}
            >
              <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: '0.95rem', color: 'var(--foreground)' }}>{t('header.notifs')}</span>
                <div className="flex items-center gap-2">
                  {unread > 0 && (
                    <button onClick={markAllRead} className="flex items-center gap-1" style={{ color: 'var(--x-blue, #1D9BF0)', fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', fontWeight: 700 }}>
                      <CheckCheck size={13} /> {t('header.read_all')}
                    </button>
                  )}
                  <button onClick={() => setNotifOpen(false)} aria-label={t('common.close')} style={{ color: 'var(--muted-foreground)' }}><X size={16} /></button>
                </div>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="px-4 py-8 text-center" style={{ color: 'var(--muted-foreground)', fontFamily: 'Inter, sans-serif', fontSize: '0.85rem' }}>
                    {t('header.no_notif')}
                  </div>
                ) : notifications.map((n) => {
                  const Icon = notifIcon(n.iconKey);
                  return (
                    <button
                      key={n.id}
                      onClick={() => { markRead(n.id); setNotifOpen(false); }}
                      className="w-full flex items-start gap-3 px-4 py-3 text-left"
                      style={{ borderBottom: '1px solid var(--border)', background: !n.read ? 'color-mix(in srgb, var(--x-blue, #1D9BF0) 8%, transparent)' : 'transparent' }}
                    >
                      <div className="flex items-center justify-center flex-shrink-0 relative" style={{ width: 36, height: 36, borderRadius: 9999, background: `${n.color}1A` }}>
                        <Icon size={16} style={{ color: n.color }} />
                        {!n.read && <span className="absolute -top-0.5 -right-0.5" style={{ width: 8, height: 8, background: 'var(--x-blue, #1D9BF0)', borderRadius: 9999, boxShadow: '0 0 0 2px var(--background)' }} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', fontWeight: n.read ? 500 : 700, color: 'var(--foreground)', lineHeight: 1.3 }}>{n.title}</div>
                        <div style={{ color: 'var(--muted-foreground)', fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', marginTop: 2 }}>{n.time}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => { setNotifOpen(false); navigate('/notifications'); }}
                className="w-full flex items-center justify-center gap-1 px-4 py-3"
                style={{ borderTop: '1px solid var(--border)', color: 'var(--x-blue, #1D9BF0)', fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', fontWeight: 700 }}
              >
                Voir toutes les notifications <ChevronRight size={14} />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
