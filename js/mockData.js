// Mock data service for DAP Assistant (Vanilla JS)
const PLATFORMS = ['YouTube', 'Twitter/X', 'Instagram', 'TikTok', 'Telegram', 'Facebook', 'Torrent Sites', 'Fan Websites'];
const PLATFORM_KEYS = ['youtube', 'twitter', 'instagram', 'tiktok', 'telegram', 'facebook', 'torrent', 'website'];
const SPORTS = ['Football', 'Basketball', 'Cricket', 'Tennis', 'Formula 1', 'Baseball', 'Soccer', 'MMA'];
const ASSET_TYPES = ['Match Highlight', 'Full Match', 'Interview', 'Press Conference', 'Behind the Scenes', 'Official Graphic', 'Promo Video', 'Training Session'];
const STATUSES = ['detected', 'reviewing', 'confirmed', 'takedown_sent', 'resolved', 'false_positive'];
const TAKEDOWN_STATUSES = ['pending', 'submitted', 'accepted', 'rejected', 'escalated'];

function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randomBetween(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function randomDate(daysBack = 30) { const d = new Date(); d.setDate(d.getDate() - Math.random() * daysBack); return d; }
function generateId() { return 'DAP-' + Math.random().toString(36).substr(2, 8).toUpperCase(); }

function generateProtectedAssets(count = 24) {
  const titles = ['Champions League Final 2026 — Full Match','NBA Finals Game 7 — Full Broadcast','IPL 2026 Final — CSK vs MI Highlights','Wimbledon Men\'s Final — Extended Highlights','F1 Monaco Grand Prix — Race Highlights','World Cup Qualifiers — Top Goals Compilation','UFC 312 — Main Event Full Fight','Super Bowl LXI — Halftime Show','Premier League — Match Day 38 Highlights','NBA All-Star Game 2026 — Full Coverage','Cricket World Cup — Semi Final Highlights','US Open Tennis — Women\'s Final','La Liga — El Clasico Highlights','Serie A — Derby della Madonnina','Bundesliga — Der Klassiker Full Match','Australian Open — Men\'s Final','MLB World Series Game 5 — Full','Olympic 100m Final — Medal Ceremony','Rugby World Cup — Quarter Finals','Boxing Championship — Undercard Fights','Tour de France — Stage 21 Coverage','MotoGP — Italian Grand Prix','Champions League — Group Stage Highlights','FIFA eWorld Cup — Grand Final'];
  const assets = [];
  for (let i = 0; i < count; i++) {
    const sport = randomFrom(SPORTS), type = randomFrom(ASSET_TYPES);
    assets.push({ id: generateId(), title: titles[i] || `${sport} — ${type} #${i+1}`, sport, type, duration: type.includes('Full') ? `${randomBetween(60,180)} min` : `${randomBetween(2,30)} min`, resolution: randomFrom(['4K','1080p','720p']), registeredAt: randomDate(60).toISOString(), fingerprints: { perceptualHash: true, audioFingerprint: type !== 'Official Graphic', cnnFeatures: true, watermark: Math.random() > 0.3 }, protectionLevel: randomFrom(['Maximum','High','Standard']), violationsDetected: randomBetween(0,45), takedownsIssued: randomBetween(0,20) });
  }
  return assets;
}

function generateViolations(count = 50) {
  const titles = ['Unauthorized full match re-upload detected','Cropped highlight clip found on social media','Screen recording of live broadcast shared','Official graphic used without attribution','Full match stream on pirate website','Highlight reel with added commentary','Modified promo video reuploaded','Interview footage redistributed','Match footage in fan compilation','Behind-the-scenes content leaked','Unauthorized clip in news broadcast','Training footage shared publicly','Press conference excerpt on social','Low quality match recording','Content embedded in blog post'];
  const violations = [];
  for (let i = 0; i < count; i++) {
    const pIdx = randomBetween(0, PLATFORMS.length-1), confidence = randomBetween(45,99);
    violations.push({ id: generateId(), assetId: generateId(), title: randomFrom(titles), platform: PLATFORMS[pIdx], platformKey: PLATFORM_KEYS[pIdx], sourceUrl: `https://${PLATFORM_KEYS[pIdx]}.com/watch/${Math.random().toString(36).substr(2,10)}`, detectedAt: randomDate(14).toISOString(), confidence, matchType: confidence > 85 ? 'Perceptual Hash' : confidence > 65 ? 'CNN Visual Match' : 'Audio Fingerprint', severity: confidence > 90 ? 'critical' : confidence > 75 ? 'high' : confidence > 60 ? 'medium' : 'low', status: randomFrom(STATUSES), uploaderInfo: { username: `user_${Math.random().toString(36).substr(2,6)}`, followers: randomBetween(100,500000), previousViolations: randomBetween(0,12) }, viewCount: randomBetween(100,2000000), sport: randomFrom(SPORTS), assetTitle: `${randomFrom(SPORTS)} — ${randomFrom(ASSET_TYPES)}` });
  }
  violations.sort((a,b) => new Date(b.detectedAt) - new Date(a.detectedAt));
  return violations;
}

function generateTakedowns(count = 30) {
  const takedowns = [];
  for (let i = 0; i < count; i++) {
    const submittedAt = randomDate(30), status = randomFrom(TAKEDOWN_STATUSES);
    takedowns.push({ id: generateId(), violationId: generateId(), platform: randomFrom(PLATFORMS), platformKey: randomFrom(PLATFORM_KEYS), requestType: randomFrom(['DMCA','Platform Report','Cease & Desist']), status, submittedAt: submittedAt.toISOString(), resolvedAt: ['accepted','rejected'].includes(status) ? new Date(submittedAt.getTime() + randomBetween(1,7)*86400000).toISOString() : null, responseTime: ['accepted','rejected'].includes(status) ? `${randomBetween(1,7)} days` : null, contentTitle: `${randomFrom(SPORTS)} — ${randomFrom(ASSET_TYPES)}` });
  }
  takedowns.sort((a,b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  return takedowns;
}

function getDashboardStats() { return { totalAssets: 247, assetsChange: '+12', totalViolations: 1843, violationsChange: '+23%', activeMonitoring: 156, monitoringChange: '+8', takedownSuccess: 94.2, takedownChange: '+2.1%', platformsCovered: 12, platformsChange: '+2', avgDetectionTime: '4.2m', detectionChange: '-18%' }; }

function getViolationsByPlatform() { return [{ name:'YouTube', violations:423, color:'#ff0000' },{ name:'Twitter/X', violations:312, color:'#1da1f2' },{ name:'Instagram', violations:278, color:'#e4405f' },{ name:'TikTok', violations:245, color:'#69c9d0' },{ name:'Telegram', violations:198, color:'#0088cc' },{ name:'Facebook', violations:167, color:'#1877f2' },{ name:'Torrent', violations:134, color:'#43a047' },{ name:'Other', violations:86, color:'#9c27b0' }]; }

function getViolationsTrend() {
  const data = [], now = new Date();
  for (let i = 29; i >= 0; i--) { const d = new Date(now); d.setDate(d.getDate()-i); data.push({ date: d.toLocaleDateString('en-US',{month:'short',day:'numeric'}), violations: randomBetween(30,120), resolved: randomBetween(15,60) }); }
  return data;
}

function getDetectionByType() { return [{ name:'Perceptual Hash', value:42, color:'#3394ff' },{ name:'CNN Visual', value:28, color:'#06b6d4' },{ name:'Audio Fingerprint', value:18, color:'#34d399' },{ name:'Logo Detection', value:8, color:'#a78bfa' },{ name:'OCR Match', value:4, color:'#fbbf24' }]; }

function getPropagationData() { return [{ country:'United States', lat:39.8, lng:-98.5, violations:345, percentage:18.7 },{ country:'India', lat:20.6, lng:78.9, violations:298, percentage:16.2 },{ country:'Brazil', lat:-14.2, lng:-51.9, violations:234, percentage:12.7 },{ country:'United Kingdom', lat:55.4, lng:-3.4, violations:189, percentage:10.3 },{ country:'Germany', lat:51.2, lng:10.4, violations:156, percentage:8.5 },{ country:'Indonesia', lat:-0.8, lng:113.9, violations:134, percentage:7.3 },{ country:'Nigeria', lat:9.1, lng:8.7, violations:112, percentage:6.1 },{ country:'Russia', lat:61.5, lng:105.3, violations:98, percentage:5.3 },{ country:'Japan', lat:36.2, lng:138.3, violations:87, percentage:4.7 },{ country:'Mexico', lat:23.6, lng:-102.6, violations:76, percentage:4.1 }]; }

function getRecentActivity() { return [{ id:1, type:'violation', message:'New critical violation detected on YouTube', time:'2 minutes ago', severity:'critical' },{ id:2, type:'takedown', message:'DMCA takedown accepted by Twitter/X', time:'15 minutes ago', severity:'success' },{ id:3, type:'asset', message:'New asset registered: Premier League Highlights', time:'32 minutes ago', severity:'info' },{ id:4, type:'violation', message:'High confidence match found on Telegram', time:'1 hour ago', severity:'warning' },{ id:5, type:'scan', message:'Automated scan completed — 12 new matches', time:'1.5 hours ago', severity:'info' },{ id:6, type:'takedown', message:'Cease & desist sent to fan-clips.net', time:'2 hours ago', severity:'warning' }]; }

function formatNumber(num) { if(num>=1000000)return(num/1000000).toFixed(1)+'M'; if(num>=1000)return(num/1000).toFixed(1)+'K'; return num.toString(); }
function formatDate(dateStr) { return new Date(dateStr).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); }
function timeAgo(dateStr) { const diff=(new Date()-new Date(dateStr))/1000; if(diff<60)return'Just now'; if(diff<3600)return`${Math.floor(diff/60)}m ago`; if(diff<86400)return`${Math.floor(diff/3600)}h ago`; return`${Math.floor(diff/86400)}d ago`; }
function getConfidenceLevel(score) { if(score>=85)return'high'; if(score>=60)return'medium'; return'low'; }
function getStatusColor(status) { const map={detected:'warning',reviewing:'primary',confirmed:'danger',takedown_sent:'accent',resolved:'success',false_positive:'neutral',pending:'warning',submitted:'primary',accepted:'success',rejected:'danger',escalated:'purple'}; return map[status]||'neutral'; }
function getStatusLabel(status) { return status.replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase()); }
