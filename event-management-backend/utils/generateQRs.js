const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// 🟢 Static event list — can be replaced with DB data later
const events = [
  { id: 'event1', title: 'Music Fest 2025' },
  { id: 'event2', title: 'Code Camp' },
  { id: 'event3', title: 'Tech Conference 2025' },
  { id: 'event4', title: 'Developer Meetup - Chennai' },
  { id: 'event5', title: 'AI & Robotics Fair' },
  { id: 'event6', title: 'Figma Workshop' }
];

// 📁 Folder to store QR images
const outputFolder = path.join(__dirname, 'public', 'qr');

// 🔧 Create folder if it doesn't exist
if (!fs.existsSync(outputFolder)) {
  fs.mkdirSync(outputFolder, { recursive: true });
}

// 🔁 Proper async loop for QR generation
const generateQRCodes = async () => {
  for (const event of events) {
    const qrData = JSON.stringify({
      eventId: event.id,
      title: event.title
    });

    const outputPath = path.join(outputFolder, `${event.id}.png`);

    try {
      await QRCode.toFile(outputPath, qrData, {
        color: {
          dark: '#000', // Black dots
          light: '#FFF' // White background
        }
      });

      console.log(`✅ QR saved for: ${event.title} -> ${outputPath}`);
    } catch (err) {
      console.error('❌ Failed to generate QR for ${event.title}, err');
    }
  }
};

// 🏁 Run the function
generateQRCodes();