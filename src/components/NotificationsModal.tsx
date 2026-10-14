import React from 'react';
import { NotificationItem, Language } from '../types';
import {
  Bell,
  X,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  MapPin,
  Clock,
  Briefcase,
  Smartphone,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';

interface NotificationsModalProps {
  notifications: NotificationItem[];
  currentLang: Language;
  onClose: () => void;
  onMarkRead: (id: string) => void;
  onRetryFailed: (id: string) => void;
  onSelectIncident?: (incidentId: string) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  notifications,
  currentLang,
  onClose,
  onMarkRead,
  onRetryFailed,
  onSelectIncident,
}) => {
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(currentLang, key);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 max-w-lg w-full my-auto overflow-hidden animate-fade-in text-xs">
        {/* Header */}
        <div className="bg-[#1e1b4b] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" />
            <h2 className="font-bold font-serif text-sm">
              Notifications & Delivery Dispatch Center
            </h2>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="p-4 space-y-3 max-h-[75vh] overflow-y-auto divide-y divide-slate-100">
          {notifications.length === 0 ? (
            <p className="p-6 text-center text-slate-500">No notifications to display.</p>
          ) : (
            notifications.map((notif) => {
              const isFailed = notif.deliveryStatus === 'failed';
              return (
                <div
                  key={notif.id}
                  className={`pt-3 first:pt-0 space-y-1.5 ${
                    !notif.read ? 'bg-amber-50/40 p-2.5 rounded-lg border border-amber-200/50' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                      {notif.type === 'possible_match' && (
                        <Sparkles className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                      )}
                      {notif.type === 'presence_update' && (
                        <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      )}
                      {notif.type === 'item_match' && (
                        <Briefcase className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      )}
                      <span>{notif.title}</span>
                    </div>

                    {/* Delivery Status Badge */}
                    <div className="flex items-center gap-1 shrink-0">
                      {notif.deliveryStatus === 'delivered' && (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                          Delivered
                        </span>
                      )}
                      {notif.deliveryStatus === 'simulated_sms' && (
                        <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded">
                          SMS Sent
                        </span>
                      )}
                      {isFailed && (
                        <span className="text-[10px] font-semibold text-red-700 bg-red-50 border border-red-200 px-1.5 py-0.5 rounded flex items-center gap-1">
                          <AlertTriangle className="w-2.5 h-2.5" />
                          Delivery Failed
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed text-[11px]">{notif.message}</p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                    <span>
                      {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>

                    <div className="flex items-center gap-2">
                      {isFailed && (
                        <button
                          onClick={() => onRetryFailed(notif.id)}
                          className="text-red-700 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Retry Gateway Dispatch</span>
                        </button>
                      )}

                      {!notif.read && (
                        <button
                          onClick={() => onMarkRead(notif.id)}
                          className="text-slate-600 font-medium hover:text-slate-900 cursor-pointer"
                        >
                          Mark as read
                        </button>
                      )}

                      {notif.incidentId && onSelectIncident && (
                        <button
                          onClick={() => {
                            onSelectIncident(notif.incidentId!);
                            onClose();
                          }}
                          className="text-orange-700 font-semibold hover:underline cursor-pointer"
                        >
                          View Case →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
