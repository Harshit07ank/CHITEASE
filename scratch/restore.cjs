const fs = require('fs');

const backup = fs.readFileSync('backup_extract/src/pages/MemberDashboard.jsx', 'utf8');

// The original cards in MemberDashboard were just called `NORMAL HOME VIEW` but wait, in backup_extract, what was it?
// Let's just find the `FLASH CARDS` down to the `Next Auction Date` section without regex relying on comments that might not exist.
const startStr = '{/* FLASH CARDS - Tightened Gaps */}';
const endStr = '{/* --- MEMBER EDITORIAL PROFILE OVERLAY --- */}'; // Actually, in backup_extract it might be something else.

const backupMatch = backup.match(/\{\/\* FLASH CARDS - Tightened Gaps \*\/\}[\s\S]*?(?=<div\s+className="absolute inset-0 z-50 pointer-events-none transition-all duration-500)/);

let originalCards = backupMatch ? backupMatch[0] : null;

if (!originalCards) {
  console.log("Could not find MemberDashboard backup cards");
} else {
  let content = fs.readFileSync('src/pages/MemberDashboard.jsx', 'utf8');
  const targetRe = /<div className="flex-1 relative z-30 -mt-8">\s*<\/div>/;
  
  // Wrap originalCards in the scrollable view div that was there before.
  originalCards = `<div className="absolute top-0 left-0 right-0 bottom-0 overflow-y-auto scrollbar-hide pb-[70px] pt-1 transition-all duration-500 ease-in-out flex flex-col" style={{ opacity: isProfileOpen ? 0 : 1, pointerEvents: isProfileOpen ? 'none' : 'auto' }}>\n` + originalCards + `\n</div>`;

  if (targetRe.test(content)) {
    content = content.replace(targetRe, `<div className="flex-1 relative z-30 -mt-8">\n${originalCards}\n</div>`);
    fs.writeFileSync('src/pages/MemberDashboard.jsx', content);
    console.log("MemberDashboard cards restored successfully!");
  } else {
    console.log("Could not find the injection point in MemberDashboard.jsx. Let's dump the file structure.");
  }
}
