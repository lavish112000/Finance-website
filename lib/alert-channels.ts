/**
 * Alert Channels - WhatsApp & Telegram Integration
 * 
 * This module provides webhook integrations for sending breaking news alerts
 * to WhatsApp (via Twilio/Meta Business API) and Telegram bots.
 */

export interface AlertPayload {
  title: string;
  summary: string;
  url: string;
  category: string;
  impact_level: 'low' | 'medium' | 'high';
  breaking: boolean;
}

export interface AlertChannel {
  name: string;
  enabled: boolean;
  send(alert: AlertPayload): Promise<boolean>;
}

// ============================================
// TELEGRAM BOT INTEGRATION
// ============================================

class TelegramChannel implements AlertChannel {
  name = 'Telegram';
  enabled = !!process.env.TELEGRAM_BOT_TOKEN;

  private botToken = process.env.TELEGRAM_BOT_TOKEN || '';
  private channelId = process.env.TELEGRAM_CHANNEL_ID || '';

  async send(alert: AlertPayload): Promise<boolean> {
    if (!this.enabled) {
      console.log('[Telegram] Channel disabled or not configured');
      return false;
    }

    try {
      const impactEmoji = {
        low: '📊',
        medium: '⚠️',
        high: '🚨',
      };

      const message = `
${alert.breaking ? '🔴 BREAKING' : impactEmoji[alert.impact_level]} *${alert.title}*

${alert.summary}

📂 ${alert.category}
🔗 [Read More](${alert.url})
      `.trim();

      const response = await fetch(
        `https://api.telegram.org/bot${this.botToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: this.channelId,
            text: message,
            parse_mode: 'Markdown',
            disable_web_page_preview: false,
          }),
        }
      );

      const result = await response.json();
      
      if (!result.ok) {
        console.error('[Telegram] Send failed:', result);
        return false;
      }

      console.log('[Telegram] Alert sent successfully');
      return true;
    } catch (error) {
      console.error('[Telegram] Error:', error);
      return false;
    }
  }
}

// ============================================
// WHATSAPP INTEGRATION (via Twilio or Meta Business API)
// ============================================

class WhatsAppChannel implements AlertChannel {
  name = 'WhatsApp';
  enabled = !!process.env.WHATSAPP_API_KEY;

  // Using Twilio for WhatsApp
  private accountSid = process.env.TWILIO_ACCOUNT_SID || '';
  private authToken = process.env.TWILIO_AUTH_TOKEN || '';
  private fromNumber = process.env.TWILIO_WHATSAPP_FROM || '';
  
  // Broadcast list (stored in database in production)
  private subscribers: string[] = [];

  async send(alert: AlertPayload): Promise<boolean> {
    if (!this.enabled) {
      console.log('[WhatsApp] Channel disabled or not configured');
      return false;
    }

    try {
      const impactEmoji = {
        low: '📊',
        medium: '⚠️',
        high: '🚨',
      };

      const message = `
${alert.breaking ? '🔴 *BREAKING NEWS*' : impactEmoji[alert.impact_level] + ' *Market Update*'}

*${alert.title}*

${alert.summary}

_Category: ${alert.category}_
Read more: ${alert.url}
      `.trim();

      // Send to all subscribers
      const results = await Promise.all(
        this.subscribers.map(async (subscriber) => {
          try {
            // Twilio API call
            const response = await fetch(
              `https://api.twilio.com/2010-04-01/Accounts/${this.accountSid}/Messages.json`,
              {
                method: 'POST',
                headers: {
                  'Authorization': 'Basic ' + Buffer.from(`${this.accountSid}:${this.authToken}`).toString('base64'),
                  'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                  From: `whatsapp:${this.fromNumber}`,
                  To: `whatsapp:${subscriber}`,
                  Body: message,
                }),
              }
            );

            return response.ok;
          } catch {
            return false;
          }
        })
      );

      const successCount = results.filter(Boolean).length;
      console.log(`[WhatsApp] Sent to ${successCount}/${this.subscribers.length} subscribers`);
      
      return successCount > 0;
    } catch (error) {
      console.error('[WhatsApp] Error:', error);
      return false;
    }
  }
}

// ============================================
// SLACK INTEGRATION (for internal team alerts)
// ============================================

class SlackChannel implements AlertChannel {
  name = 'Slack';
  enabled = !!process.env.SLACK_WEBHOOK_URL;

  private webhookUrl = process.env.SLACK_WEBHOOK_URL || '';

  async send(alert: AlertPayload): Promise<boolean> {
    if (!this.enabled) {
      console.log('[Slack] Channel disabled or not configured');
      return false;
    }

    try {
      const color = {
        low: '#36a64f',
        medium: '#f2c744',
        high: '#cc0000',
      };

      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attachments: [
            {
              color: color[alert.impact_level],
              title: `${alert.breaking ? '🔴 BREAKING: ' : ''}${alert.title}`,
              title_link: alert.url,
              text: alert.summary,
              fields: [
                { title: 'Category', value: alert.category, short: true },
                { title: 'Impact', value: alert.impact_level.toUpperCase(), short: true },
              ],
              footer: 'Finance Platform Alerts',
              ts: Math.floor(Date.now() / 1000),
            },
          ],
        }),
      });

      if (!response.ok) {
        console.error('[Slack] Send failed');
        return false;
      }

      console.log('[Slack] Alert sent successfully');
      return true;
    } catch (error) {
      console.error('[Slack] Error:', error);
      return false;
    }
  }
}

// ============================================
// ALERT SERVICE (Facade Pattern)
// ============================================

const channels: AlertChannel[] = [
  new TelegramChannel(),
  new WhatsAppChannel(),
  new SlackChannel(),
];

export async function sendAlert(alert: AlertPayload): Promise<{ channel: string; success: boolean }[]> {
  const results = await Promise.all(
    channels.map(async (channel) => ({
      channel: channel.name,
      success: await channel.send(alert),
    }))
  );

  return results;
}

export async function sendBreakingAlert(article: {
  title: string;
  description: string;
  slug: string;
  category: string;
  impact_level: 'low' | 'medium' | 'high';
  breaking: boolean;
}): Promise<void> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  
  const alert: AlertPayload = {
    title: article.title,
    summary: article.description,
    url: `${baseUrl}/${article.category}/${article.slug}`,
    category: article.category,
    impact_level: article.impact_level,
    breaking: article.breaking,
  };

  const results = await sendAlert(alert);
  
  console.log('Alert dispatch results:', results);
}

export function getEnabledChannels(): string[] {
  return channels.filter((c) => c.enabled).map((c) => c.name);
}
