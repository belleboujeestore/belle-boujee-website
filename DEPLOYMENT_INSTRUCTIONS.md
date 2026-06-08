# Belle Boujee - Deployment Instructions

## EASIEST METHOD: Deploy with Vercel CLI

### Step 1: Install Vercel CLI
Open your terminal in this folder and run:
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```
(This will open your browser - create a free account with your email or GitHub)

### Step 3: Deploy!
```bash
vercel
```

Just follow the prompts:
- Set up and deploy? **Y**
- Which scope? (Press Enter)
- Link to existing project? **N**
- Project name? **belle-boujee-website** (or press Enter)
- In which directory is your code located? **./** (press Enter)
- Want to override settings? **N**

**That's it!** Vercel will give you a URL like: `https://belle-boujee-website.vercel.app`

### Step 4: Add Your GoDaddy Domain

After deployment:
1. Go to your Vercel dashboard
2. Click on your project
3. Go to **Settings > Domains**
4. Add your domain (e.g., `belleboujee.com`)
5. Vercel will show you DNS records to add in GoDaddy

---

## GoDaddy DNS Settings (You'll do this last)

1. Login to GoDaddy
2. Go to: My Products > Domains > Your Domain > DNS
3. Add these records (Vercel will show you the exact values):
   - Type: **A Record**
   - Name: **@**
   - Value: **76.76.21.21**
   
   - Type: **CNAME**
   - Name: **www**
   - Value: **cname.vercel-dns.com**

4. Wait 24-48 hours for DNS to propagate (usually faster!)

---

## Need Help?

If you get stuck, let me know which step and I'll guide you through it!
