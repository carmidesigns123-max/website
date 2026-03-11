# Carmi Designs - Netlify Deployment Guide

## Overview
Your Carmi Designs website is ready to deploy on Netlify. This guide walks you through the deployment process.

## Prerequisites
- GitHub, GitLab, or Bitbucket account with your code repository
- Netlify account (free at netlify.com)

## Step 1: Prepare Your Repository

Make sure your code is pushed to a Git repository:

```bash
git add .
git commit -m "Ready for Netlify deployment"
git push origin main
```

## Step 2: Deploy to Netlify

### Option A: Connect via Git (Recommended)

1. Go to [netlify.com](https://netlify.com) and sign in with your GitHub/GitLab/Bitbucket account
2. Click **"New site from Git"**
3. Select your repository provider (GitHub, GitLab, or Bitbucket)
4. Authorize Netlify to access your repositories
5. Select the **Carmi Designs** repository
6. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** (leave as default, or set to 18+)
7. Click **"Deploy site"**

Netlify will automatically build and deploy your site.

### Option B: Manual Deployment (Drag and Drop)

1. Build the project locally:
```bash
npm run build
```

2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder onto Netlify
4. Your site will be deployed with a temporary URL

## Step 3: Connect Your Custom Domain

### If you have a domain:

1. In your Netlify dashboard, go to **Domain settings**
2. Click **"Add custom domain"**
3. Enter your domain name
4. Follow Netlify's instructions to update DNS records with your domain registrar
5. Netlify will automatically provision an SSL certificate

### Temporary URL:
While setting up your domain, you'll have a Netlify subdomain (e.g., `carmi-designs-xyz.netlify.app`)

## Step 4: Automatic Deployments

Once connected via Git:
- Every push to your main branch automatically triggers a deployment
- Netlify shows deployment status and build logs
- Previous deployments can be rolled back if needed

## Step 5: Environment Variables (if needed)

In Netlify Dashboard:
1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Add any environment variables (currently none required for this site)

## Deployment Checklist

- ✓ All changes committed to Git
- ✓ Build completes without errors (`npm run build`)
- ✓ netlify.toml is present in root directory
- ✓ dist/ folder is created and contains index.html
- ✓ Navigation links work correctly
- ✓ Contact form is functional
- ✓ All images load properly

## Important Notes

1. **Automatic Redirects**: The netlify.toml file automatically redirects all routes to index.html for single-page app routing
2. **SSL Certificate**: Automatically provisioned by Netlify (free)
3. **Build Logs**: Check Netlify dashboard for any build issues
4. **Performance**: Netlify provides CDN for fast global delivery

## Troubleshooting

### Build fails:
- Check build logs in Netlify dashboard
- Ensure all dependencies are in package.json
- Verify npm run build works locally

### Site shows blank page:
- Check browser console for errors
- Verify dist/index.html exists
- Check that all asset paths are correct

### Contact form not working:
- Ensure Supabase environment variables are set
- Check that send-email edge function is deployed
- Verify CORS settings

## Support

For Netlify help: [Netlify Documentation](https://docs.netlify.com)

For your project: Contact mail@carmidesigns.com
