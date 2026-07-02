// --- 1. Import Dependencies ---
const express = require('express');
const puppeteer = require('puppeteer');
const cors = require('cors');
const mongoose = require('mongoose');
const ScanResult = require('./models/ScanResult');

// --- 2. Set up Express App ---
const app = express();
const PORT = 3001;

// --- 3. Middleware ---
app.use(cors());
app.use(express.json());

// --- 4. Database Connection ---
mongoose.connect('mongodb://127.0.0.1:27017/privacy_guard').then(() => {
    console.log("Connected to MongoDB");
}).catch(err => {
    console.error("MongoDB connection error:", err);
});

// --- 5. Define Known Trackers & Helper functions ---
const TRACKER_WEIGHTS = {
    'google-analytics.com': 5,
    'googletagmanager.com': 5,
    'hotjar.com': 10,
    'hubspot.com': 10,
    'scorecardresearch.com': 12,
    'connect.facebook.net': 15,
    'doubleclick.net': 15
};

function calculateRiskScore(url, trackers, cookies, privacyPolicy) {
    let score = 10;
    
    let trackerPenalty = 0;
    for (const tracker of trackers) {
        trackerPenalty += TRACKER_WEIGHTS[tracker] !== undefined ? TRACKER_WEIGHTS[tracker] : 8;
    }
    score += Math.min(trackerPenalty, 50);

    if (url.startsWith('https://')) {
        score -= 5;
    } else if (url.startsWith('http://')) {
        score += 25;
    }

    if (cookies.thirdParty) score += 25;
    if (privacyPolicy.found) score -= 10;
    else score += 25;

    return Math.max(0, Math.min(Math.round(score), 100));
}

// --- 6. Main '/analyze' endpoint ---
app.post('/analyze', async (req, res) => {
    const { url } = req.body;

    if (!url || !url.startsWith('http')) {
        return res.status(400).json({ error: 'A valid URL is required.' });
    }

    try {
        // --- A. Check MongoDB Cache ---
        console.log(`Checking cache for: ${url}`);
        const existingRecord = await ScanResult.findOne({ url });
        
        if (existingRecord) {
            // Check if record is younger than 24 hours
            const ONE_DAY_MS = 24 * 60 * 60 * 1000;
            const now = new Date();
            const age = now - existingRecord.scannedAt;
            
            if (age < ONE_DAY_MS) {
                console.log("Returning cached result.");
                return res.json(existingRecord);
            } else {
                console.log("Cache expired. Initiating new scan.");
            }
        } else {
            console.log("No cache found. Initiating new scan.");
        }

        let browser = null;
        try {
            // --- B. Launch Puppeteer ---
            browser = await puppeteer.launch({
                 headless: "new"
            });
            const page = await browser.newPage();

            // --- C. Collect Data ---
            const foundTrackers = new Set();
            
            page.on('request', (request) => {
                const requestUrl = request.url();
                for (const tracker in TRACKER_WEIGHTS) {
                    if (requestUrl.includes(tracker)) {
                        foundTrackers.add(tracker);
                    }
                }
            });

            await page.goto(url, { waitUntil: 'networkidle2', timeout: 25000 });
            console.log("Page loaded successfully.");

            // --- D. Analyze Cookies ---
            const cookies = await page.cookies();
            const siteHostname = new URL(url).hostname;
            const thirdPartyCookies = cookies.filter(cookie => !cookie.domain.includes(siteHostname)).length > 0;

            // --- E. Find Privacy Policy Link ---
            const privacyPolicy = await page.evaluate(() => {
                const links = Array.from(document.querySelectorAll('a'));
                for (const link of links) {
                    const text = link.innerText.toLowerCase();
                    const href = link.href;
                    if ((text.includes('privacy') || text.includes('policy')) && href) {
                        return { found: true, url: href };
                    }
                }
                return { found: false, url: null };
            });
            
            const trackersArray = Array.from(foundTrackers);
            const cookiesData = {
                count: cookies.length,
                thirdParty: thirdPartyCookies
            };

            const riskScore = calculateRiskScore(url, trackersArray, cookiesData, privacyPolicy);

            console.log("Analysis complete.");
            
            // --- F. Save to MongoDB ---
            const newResult = await ScanResult.findOneAndUpdate(
                { url },
                {
                    url,
                    trackers: trackersArray,
                    cookies: cookiesData,
                    privacyPolicy,
                    riskScore,
                    scannedAt: new Date()
                },
                { upsert: true, new: true } // Create if doesn't exist, replace if it does
            );

            // --- G. Send the response ---
            res.json(newResult);

        } catch (error) {
            console.error('An error occurred during puppeteer analysis:', error.message);
            res.status(500).json({ error: 'Failed to analyze the website. It might be down or blocking automated tools.' });
        } finally {
            if (browser) {
                await browser.close();
            }
        }

    } catch (error) {
        console.error('Server error:', error.message);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// --- 7. Start the server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
