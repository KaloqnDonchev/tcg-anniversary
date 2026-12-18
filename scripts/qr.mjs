// Generates a print-ready QR code PNG for the site.
// Usage: npm run qr -- https://your-site.vercel.app [out.png]
import QRCode from 'qrcode'

const [url, out = 'qr.png'] = process.argv.slice(2)
if (!url) {
  console.error('Usage: npm run qr -- <url> [out.png]')
  process.exit(1)
}

await QRCode.toFile(out, url, {
  width: 1200,
  margin: 2,
  errorCorrectionLevel: 'H',
  color: { dark: '#120f0cff', light: '#f4ecd8ff' },
})
console.log(`QR for ${url} → ${out}`)
