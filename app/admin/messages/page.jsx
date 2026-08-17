'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  MessageSquare, 
  Trash2, 
  MailOpen, 
  Mail, 
  AlertCircle, 
  RefreshCcw, 
  Clock, 
  CheckCircle2, 
  X, 
  Inbox 
} from 'lucide-react';

function getRelativeTime(dateString) {
  if (!dateString) return 'Just now';
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  
  // Delete Modal State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);

  const fetchMessages = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/messages');
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to fetch messages.');
      }
      setMessages(json.data);
    } catch (err) {
      setError(err.message || 'Something went wrong while loading your messages.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const handleToggleReadStatus = async (id, currentStatus) => {
    setActionLoadingId(id);
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: !currentStatus }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to update message status.');
      }
      setMessages((prev) =>
        prev.map((msg) => (msg.id === id ? { ...msg, isRead: json.data.isRead } : msg))
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const openDeleteModal = (msg) => {
    setMessageToDelete(msg);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!messageToDelete) return;
    const id = messageToDelete.id;
    setActionLoadingId(id);
    setDeleteModalOpen(false);

    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: 'DELETE',
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.message || 'Failed to delete message.');
      }
      setMessages((prev) => prev.filter((msg) => msg.id !== id));
    } catch (err) {
      alert(err.message);
    } finally {
      setActionLoadingId(null);
      setMessageToDelete(null);
    }
  };

  const unreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[var(--border-color)]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Messages</h1>
            {unreadCount > 0 && (
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-[var(--accent-color)] text-[var(--accent-text)] shadow-sm animate-pulse">
                {unreadCount} unread
              </span>
            )}
          </div>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Messages submitted by visitors through your profile.
          </p>
        </div>

        <button
          onClick={() => fetchMessages(true)}
          disabled={refreshing || loading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] transition-all text-xs font-semibold cursor-pointer shadow-sm disabled:opacity-50"
        >
          <RefreshCcw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Loading Skeleton State */}
      {loading && !refreshing && (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div 
              key={n} 
              className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] animate-pulse space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[var(--border-color)] opacity-40" />
                  <div className="space-y-1.5">
                    <div className="w-32 h-4 bg-[var(--border-color)] rounded-md opacity-60" />
                    <div className="w-20 h-3 bg-[var(--border-color)] rounded-md opacity-40" />
                  </div>
                </div>
                <div className="w-16 h-6 bg-[var(--border-color)] rounded-lg opacity-40" />
              </div>
              <div className="space-y-2 pt-2">
                <div className="w-full h-4 bg-[var(--border-color)] rounded-md opacity-50" />
                <div className="w-3/4 h-4 bg-[var(--border-color)] rounded-md opacity-40" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-3xl bg-[var(--bg-card)] border border-rose-500/20 gap-3 shadow-lg">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[var(--text-primary)]">Unable to load messages</h3>
          <p className="text-xs text-[var(--text-muted)] max-w-sm">
            {error}
          </p>
          <button
            onClick={() => fetchMessages(false)}
            className="mt-2 px-4 py-2 rounded-xl bg-[var(--accent-color)] text-[var(--accent-text)] text-xs font-bold cursor-pointer transition-transform hover:scale-105 active:scale-95 shadow-md"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && messages.length === 0 && (
        <div className="flex flex-col items-center justify-center p-16 text-center rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] gap-3 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-muted)]">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-[var(--text-primary)]">No messages yet</h3>
          <p className="text-xs text-[var(--text-muted)] max-w-xs leading-relaxed">
            When visitors contact you through your profile, their messages will appear here.
          </p>
        </div>
      )}

      {/* Messages List */}
      {!error && messages.length > 0 && (
        <div className="grid gap-4">
          {messages.map((msg) => {
            const isUnread = !msg.isRead;
            const isActionable = actionLoadingId === msg.id;

            return (
              <div
                key={msg.id}
                className={`p-5 sm:p-6 rounded-2xl border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between gap-4 ${
                  isUnread
                    ? 'bg-[var(--bg-card)] border-[var(--accent-color)]/60 shadow-lg shadow-[var(--glow-color)]'
                    : 'bg-[var(--bg-card)]/50 border-[var(--border-color)] opacity-85 hover:opacity-100'
                }`}
              >
                {/* Top Info Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-colors ${
                      isUnread 
                        ? 'bg-[var(--accent-color)]/15 border-[var(--accent-color)]/40 text-[var(--accent-color)]' 
                        : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-muted)]'
                    }`}>
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className={`text-sm tracking-tight ${isUnread ? 'font-bold text-[var(--text-primary)]' : 'font-semibold text-[var(--text-secondary)]'}`}>
                          {msg.name}
                        </h4>
                        {isUnread && (
                          <span className="w-2 h-2 rounded-full bg-[var(--accent-color)] shadow-sm animate-pulse" />
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] font-medium mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>{getRelativeTime(msg.createdAt)}</span>
                      </div>
                    </div>
                  </div>

                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${
                    isUnread
                      ? 'bg-[var(--accent-color)]/10 text-[var(--accent-color)] border-[var(--accent-color)]/25'
                      : 'bg-[var(--bg-primary)] text-[var(--text-muted)] border-[var(--border-color)]'
                  }`}>
                    {isUnread ? 'Unread' : 'Read'}
                  </span>
                </div>

                {/* Message Body */}
                <div className="pl-1 sm:pl-[52px]">
                  <p className="text-xs sm:text-sm text-[var(--text-primary)] whitespace-pre-wrap leading-relaxed">
                    {msg.message}
                  </p>
                </div>

                {/* Actions Footer */}
                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--border-color)]/60">
                  <button
                    onClick={() => handleToggleReadStatus(msg.id, msg.isRead)}
                    disabled={isActionable}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hover)] text-xs font-semibold transition-all cursor-pointer disabled:opacity-50"
                  >
                    {msg.isRead ? (
                      <>
                        <Mail className="w-3.5 h-3.5" />
                        <span>Mark as unread</span>
                      </>
                    ) : (
                      <>
                        <MailOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent-color)' }} />
                        <span>Mark as read</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => openDeleteModal(msg)}
                    disabled={isActionable}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 text-xs font-semibold transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-sm rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] p-6 shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[var(--text-primary)]">Delete message?</h3>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                Are you sure you want to delete this message? This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              <button
                onClick={() => setDeleteModalOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-xs font-bold cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 px-4 rounded-xl bg-rose-500 text-white text-xs font-bold hover:bg-rose-600 transition-colors cursor-pointer shadow-lg shadow-rose-500/20"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}