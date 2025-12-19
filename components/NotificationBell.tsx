'use client';

import { useState, useEffect } from 'react';
import { Bell, BellOff } from 'lucide-react';

export default function NotificationBell() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
      // Check if already subscribed (mock check)
      const subscribed = localStorage.getItem('push_subscribed');
      if (subscribed) setIsSubscribed(true);
    }
  }, []);

  const subscribeUser = async () => {
    if (!('serviceWorker' in navigator)) return;

    try {
      const _registration = await navigator.serviceWorker.ready;
      
      // In a real app, you would get the VAPID key from server
      // const response = await fetch('/api/notifications/vapid-key');
      // const { publicKey } = await response.json();
      
      // For demo, we just ask for permission
      const result = await Notification.requestPermission();
      setPermission(result);

      if (result === 'granted') {
        // Mock subscription
        // const subscription = await registration.pushManager.subscribe({
        //   userVisibleOnly: true,
        //   applicationServerKey: urlBase64ToUint8Array(publicKey)
        // });
        
        // await fetch('/api/notifications/subscribe', {
        //   method: 'POST',
        //   body: JSON.stringify(subscription),
        //   headers: {
        //     'Content-Type': 'application/json'
        //   }
        // });

        setIsSubscribed(true);
        localStorage.setItem('push_subscribed', 'true');
        alert('Successfully subscribed to breaking alerts!');
      }
    } catch (error) {
      console.error('Error subscribing to push notifications:', error);
    }
  };

  const unsubscribeUser = async () => {
    setIsSubscribed(false);
    localStorage.removeItem('push_subscribed');
    alert('Unsubscribed from alerts.');
  };

  if (permission === 'denied') {
    return (
      <button className="p-2 text-gray-400 cursor-not-allowed" title="Notifications blocked">
        <BellOff size={20} />
      </button>
    );
  }

  return (
    <button
      onClick={isSubscribed ? unsubscribeUser : subscribeUser}
      className={`p-2 rounded-full transition-colors ${
        isSubscribed 
          ? 'text-blue-600 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400' 
          : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
      }`}
      title={isSubscribed ? "Unsubscribe from alerts" : "Subscribe to breaking alerts"}
    >
      {isSubscribed ? <Bell size={20} fill="currentColor" /> : <Bell size={20} />}
    </button>
  );
}
