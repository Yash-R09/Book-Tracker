import { useEffect, useRef } from 'react';

const FIVE_MINUTES = 5 * 60 * 1000;
const ONE_DAY = 24 * 60 * 60 * 1000;

export const useDueNotifications = (items, triggerKey = '') => {
  const notifiedRef = useRef(new Set());
  const permissionRequestedRef = useRef(false);

  useEffect(() => {
    if (!('Notification' in window)) {
      return;
    }

    // Try to request permission once per session (some browsers require a user gesture).
    if (!permissionRequestedRef.current && Notification.permission !== 'granted') {
      permissionRequestedRef.current = true;
      try {
        Notification.requestPermission();
      } catch {
        // Ignore.
      }
    }

    const startOfLocalDayMs = (d) => {
      const date = new Date(d);
      if (Number.isNaN(date.getTime())) return NaN;
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    };

    const parseDueDateStartMs = (dueDate) => {
      if (!dueDate) return NaN;
      // Support date-only inputs like "YYYY-MM-DD" and ISO strings.
      if (typeof dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
        return startOfLocalDayMs(`${dueDate}T00:00:00`);
      }
      return startOfLocalDayMs(dueDate);
    };

    const formatDueForMessage = (dueDate) => {
      // Prefer the user's locale; keep it short and readable.
      const d =
        typeof dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dueDate)
          ? new Date(`${dueDate}T00:00:00`)
          : new Date(dueDate);
      if (Number.isNaN(d.getTime())) return 'an unknown date';
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    };

    const checkDue = () => {
      if (Notification.permission !== 'granted') return;

      const nowStart = startOfLocalDayMs(Date.now());
      const tomorrowStart = nowStart + ONE_DAY;

      (items || []).forEach((item) => {
        if (!item.dueDate || !item.book || item.status === 'completed') return;

        const dueStart = parseDueDateStartMs(item.dueDate);
        if (Number.isNaN(dueStart) || Number.isNaN(nowStart)) return;

        let title = '';
        let bucket = '';

        if (dueStart < nowStart) {
          bucket = 'overdue';
          title = `📚 OVERDUE: ${item.book.title} was due on ${formatDueForMessage(item.dueDate)}`;
        } else if (dueStart === nowStart) {
          bucket = 'today';
          title = `📚 Due Today: ${item.book.title} is due back today`;
        } else if (dueStart === tomorrowStart) {
          bucket = 'tomorrow';
          title = `📚 Due Tomorrow: ${item.book.title} is due tomorrow`;
        } else {
          return;
        }

        const key = `${item.userId}-${item.book._id}-${String(item.dueDate)}-${bucket}`;
        if (notifiedRef.current.has(key)) return;

        const chapterText =
          item.currentChapter && item.currentChapter > 0
            ? `Finish Chapter ${item.currentChapter} of ${item.book.title}`
            : `Continue reading ${item.book.title}`;

        const body = item.dueNote ? `${chapterText} - ${item.dueNote}` : chapterText;
        // eslint-disable-next-line no-console
        console.log('[due-notification]', { bucket, title, body, bookId: item.book._id, dueDate: item.dueDate });

        new Notification(title, { body });
        notifiedRef.current.add(key);
      });
    };

    const intervalId = setInterval(checkDue, FIVE_MINUTES);
    checkDue();

    return () => clearInterval(intervalId);
  }, [items, triggerKey]);
};

