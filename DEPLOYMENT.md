# DEPLOYMENT GUIDE

## 📦 Netlify Deployment (Recommended)

### Prerequisites

- GitHub account
- Netlify account (free tier is sufficient)
- Domain name (optional)

---

## 🚀 Step-by-Step Deployment

### 1. Push Code to GitHub

```bash
# Initialize git repository
cd Finance-website
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Finance Media Platform"

# Add remote repository
git remote add origin https://github.com/yourusername/finance-website.git

# Push to GitHub
git push -u origin main
```

### 2. Connect to Netlify

1. Go to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub**
4. Select your repository: `finance-website`
5. Configure build settings (should auto-detect):

   ```
   Build command: npm run build
   Publish directory: .next
   ```

6. Click **"Deploy site"**

### 3. Enable Netlify Identity

1. Go to **Site Settings** → **Identity**
2. Click **"Enable Identity"**
3. Under **Registration**, select **"Invite only"** (recommended)
4. Under **External providers**, optionally enable Google/GitHub login
5. Click **"Enable Git Gateway"**

### 4. Create Admin User

1. Go to **Identity** tab
2. Click **"Invite users"**
3. Enter admin email
4. User will receive invitation email
5. They complete signup and set password

### 5. Set Environment Variables

1. Go to **Site Settings** → **Environment variables**
2. Add the following:

```env
NEXT_PUBLIC_SITE_URL=https://your-site-name.netlify.app
NEXT_PUBLIC_SITE_NAME=Finance Media Platform
OPENAI_API_KEY=your_openai_key_here
```

### 6. Configure Custom Domain (Optional)

1. Go to **Domain settings**
2. Click **"Add custom domain"**
3. Enter your domain name
4. Follow DNS configuration instructions
5. Enable HTTPS (automatic with Netlify)

### 7. Test Deployment

1. Visit your site: `https://your-site-name.netlify.app`
2. Test CMS: `https://your-site-name.netlify.app/admin`
3. Test admin dashboard: `https://your-site-name.netlify.app/admin-dashboard`

---

## 🔐 Security Checklist

### Before Going Live

- [ ] Change default admin credentials
- [ ] Set up Netlify Identity properly
- [ ] Configure invite-only registration
- [ ] Set strong password requirements
- [ ] Enable two-factor authentication (if available)
- [ ] Review and update `.env` variables
- [ ] Set up SSL certificate (automatic with Netlify)
- [ ] Configure proper CORS if needed
- [ ] Review privacy policy and terms
- [ ] Set up error monitoring (Sentry, etc.)

---

## 🔄 Continuous Deployment

### Automatic Deployments

Netlify automatically deploys when you push to GitHub:

```bash
# Make changes
git add .
git commit -m "Update: Add new article"
git push

# Netlify automatically builds and deploys
```

### Deploy Previews

- Every pull request gets a preview URL
- Test changes before merging to main
- Automatic cleanup when PR is closed

---

## 📊 Post-Deployment Setup

### 1. Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (domain or URL prefix)
3. Verify ownership (DNS or HTML file)
4. Submit sitemap: `https://yourdomain.com/sitemap.xml`
5. Submit news sitemap: `https://yourdomain.com/api/news-sitemap`

### 2. Google News

1. Wait 3+ months of consistent publishing
2. Go to [Google News Publisher Center](https://publishercenter.google.com)
3. Add your publication
4. Submit for review
5. Wait for approval (2-4 weeks)

### 3. Analytics Setup

Add Google Analytics:

1. Create GA4 property
2. Get measurement ID
3. Add to `.env`:

   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

4. Implement tracking (optional enhancement)

### 4. Performance Monitoring

1. Set up Netlify Analytics (built-in)
2. Optional: Add Vercel Speed Insights
3. Monitor Core Web Vitals
4. Set up uptime monitoring

---

## 🛠️ Troubleshooting

### Build Fails

**Error: Module not found**

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Error: Out of memory**

```bash
# Increase Node memory (in netlify.toml)
[build]
  command = "NODE_OPTIONS='--max-old-space-size=4096' npm run build"
```

### CMS Issues

**Can't login to CMS**

- Ensure Git Gateway is enabled
- Check Identity settings
- Verify user invitation was accepted

**CMS not saving changes**

- Check GitHub repository permissions
- Verify Git Gateway connection
- Check Netlify Identity status

### Admin Dashboard

**401 Unauthorized**

- Clear browser cache
- Re-login with admin credentials
- Check role permissions

---

## 📈 Optimization Tips

### Performance

1. **Enable caching**

   ```toml
   # In netlify.toml
   [[headers]]
     for = "/uploads/*"
     [headers.values]
       Cache-Control = "public, max-age=31536000"
   ```

2. **Optimize images**
   - Use WebP format
   - Compress before upload
   - Use Next.js Image component

3. **Reduce bundle size**
   - Dynamic imports for large components
   - Tree-shaking unused code
   - Code splitting

### SEO

1. **Submit sitemaps regularly**
2. **Monitor Google Search Console**
3. **Fix crawl errors promptly**
4. **Update content regularly**
5. **Build quality backlinks**

---

## 🔄 Maintenance

### Regular Tasks

**Daily:**

- Monitor breaking news
- Check analytics
- Respond to comments

**Weekly:**

- Publish new content
- Review trending topics
- Update featured articles
- Check site performance

**Monthly:**

- Review analytics reports
- Update SEO strategy
- Check for broken links
- Security updates
- Backup content

---

## 📞 Support Resources

### Documentation

- [Netlify Docs](https://docs.netlify.com)
- [Next.js Docs](https://nextjs.org/docs)
- [Decap CMS Docs](https://decapcms.org/docs)

### Community

- [Netlify Community](https://answers.netlify.com)
- [Next.js Discord](https://discord.gg/nextjs)
- [GitHub Issues](https://github.com/yourusername/finance-website/issues)

---

## ✅ Launch Checklist

Before announcing your site:

- [ ] All pages load correctly
- [ ] Mobile responsive
- [ ] Forms work (contact, comments)
- [ ] CMS functional
- [ ] Admin dashboard secure
- [ ] Analytics tracking
- [ ] SEO optimized
- [ ] Social sharing works
- [ ] RSS feed accessible
- [ ] Legal pages complete
- [ ] Contact information correct
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Google Search Console verified
- [ ] Sitemap submitted

---

**Ready to launch! 🚀**

Your finance media platform is now live and ready to serve content to millions of users!
