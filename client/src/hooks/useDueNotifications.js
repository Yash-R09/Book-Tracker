import { useEffect, useRef } from 'react';

const FIVE_MINUTES = 5 * 60 * 1000;
const ONE_DAY = 24 * 60 * 60 * 1000;

export const useDueNotifications = (items) => {
  const notifiedRef = useRef(new Set());

  useEffect(() => {
    if (!('Notification' in window)) {
      return;
    }

    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    const checkDue = () => {
      if (Notification.permission !== 'granted') return;

      const now = Date.now();

      (items || []).forEach((item) => {
        if (!item.dueDate || !item.book || item.status === 'completed') return;

        const dueTime = new Date(item.dueDate).getTime();
        const diff = dueTime - now;

        if (diff <= ONE_DAY && diff > 0) {
          const key = `${item.userId}-${item.book._id}-${item.dueDate}`;
          if (!notifiedRef.current.has(key)) {
            const chapterText =
              item.currentChapter && item.currentChapter > 0
                ? `Finish Chapter ${item.currentChapter} of ${item.book.title}`
                : `Continue reading ${item.book.title}`;

            const body = item.dueNote ? `${chapterText} - ${item.dueNote}` : chapterText;
            new Notification('Book Reminder', {
              body
            });

            notifiedRef.current.add(key);
          }
        }
      });
    };

    const intervalId = setInterval(checkDue, FIVE_MINUTES);
    checkDue();

    return () => clearInterval(intervalId);
  }, [items]);
};

