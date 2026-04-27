const fs = require('fs');

const currentForeman = fs.readFileSync('src/pages/ForemanDashboard.jsx', 'utf8');
const backupForeman = fs.readFileSync('backup_extract/src/pages/ForemanDashboard.jsx', 'utf8');

// 1. Extract icons from backup Foreman
const iconsMatch = backupForeman.match(/\/\/ 1\. Bold Rupee Symbol[\s\S]*?(?=\/\*\*\n \* Universal Secondary Page)/);
const iconsText = iconsMatch ? iconsMatch[0] : '';

// 2. Extract state logic from backup HomeContent
const backupHomeContentMatch = backupForeman.match(/const HomeContent = \(\{ onNavigate \}\) => \{([\s\S]*?)return/);
const stateLogic = backupHomeContentMatch ? backupHomeContentMatch[1] : '';

// Remove the local isProfileOpen state from the old logic since we inject it from props
const filteredStateLogic = stateLogic.split('\n').filter(line => !line.includes('isProfileOpen')).join('\n');

// 3. Extract the middle flash cards from backup HomeContent
const flashCardsMatch = backupForeman.match(/\{?\/\* NORMAL HOME VIEW \*\/\}?([\s\S]*?)<\!-- RESTORED PROFILE/);
// Actually let's just match everything from NORMAL HOME VIEW up to RESTORED PROFILE
const mainContentMatch = backupForeman.match(/\{?\/\* NORMAL HOME VIEW \*\/\}?[\s\S]*?(?=\{\/\* RESTORED PROFILE)/);
let originalCards = mainContentMatch ? mainContentMatch[0] : '';
// The original used pointerEvents: isProfileOpen ? 'none' : 'auto', we need to make sure it handles isProfileOpen properly

// 4. Inject into current Foreman
let updatedForeman = currentForeman;

// Add icons before SecondaryPage
updatedForeman = updatedForeman.replace('/**\n * Universal Secondary Page Container', iconsText + '\n/**\n * Universal Secondary Page Container');

// Add state to HomeContent
updatedForeman = updatedForeman.replace(
  'const HomeContent = ({ onNavigate, isProfileOpen, setIsProfileOpen }) => {',
  'const HomeContent = ({ onNavigate, isProfileOpen, setIsProfileOpen }) => {\n' + filteredStateLogic
);

// Replace blank state with original cards
const blankStateMatch = currentForeman.match(/<div className="flex-1 relative z-30 -mt-8 flex flex-col items-center justify-center pointer-events-none" style=\{\{ opacity: isProfileOpen \? 0 : 1 \}\}>[\s\S]*?<\/div>\n\n\s*\{\/\* --- 4\. FOREMAN/);

if (blankStateMatch) {
  let toInsert = `<div className="flex-1 relative z-30 -mt-8">\n${originalCards}\n</div>\n\n      {/* --- 4. FOREMAN`;
  updatedForeman = updatedForeman.replace(blankStateMatch[0], toInsert);
} else {
  console.log("Could not find Foreman blank state");
}

fs.writeFileSync('src/pages/ForemanDashboard.jsx', updatedForeman);
console.log('Foreman updated');


// ---------------- MEMBER DASHBOARD ----------------
const currentMember = fs.readFileSync('src/pages/MemberDashboard.jsx', 'utf8');
const backupMember = fs.readFileSync('backup_extract/src/pages/MemberDashboard.jsx', 'utf8');

// Extract member icons
const mIconsMatch = backupMember.match(/\/\/ 1\. Bold Rupee Symbol[\s\S]*?(?=\/\*\*\n \* Universal Secondary Page)/);
const mIconsText = mIconsMatch ? mIconsMatch[0] : '';

// Extract member state logic
const mBackupHomeContentMatch = backupMember.match(/const HomeContent = \(\{ onNavigate \}\) => \{([\s\S]*?)return/);
const mStateLogic = mBackupHomeContentMatch ? mBackupHomeContentMatch[1] : '';
const mFilteredStateLogic = mStateLogic.split('\n').filter(line => !line.includes('isProfileOpen')).join('\n');

// Extract member central view
const mMainContentMatch = backupMember.match(/\{?\/\* NORMAL HOME VIEW \*\/\}?[\s\S]*?(?=\{\/\* MEMBER PROGRESS CIRCLE)/);
let mOriginalCards = mMainContentMatch ? mMainContentMatch[0] : '';
// Add the missing end part that transitions into the profile
const mProgressMatch = backupMember.match(/\{\/\* MEMBER PROGRESS CIRCLE[\s\S]*?(?=\{\/\* RESTORED PROFILE)/);
if(mProgressMatch) mOriginalCards += mProgressMatch[0];

let updatedMember = currentMember;
updatedMember = updatedMember.replace('/**\n * Universal Secondary Page Container', mIconsText + '\n/**\n * Universal Secondary Page Container');
updatedMember = updatedMember.replace(
  'const HomeContent = ({ onNavigate, isProfileOpen, setIsProfileOpen }) => {',
  'const HomeContent = ({ onNavigate, isProfileOpen, setIsProfileOpen }) => {\n' + mFilteredStateLogic
);

const mBlankStateMatch = currentMember.match(/<div className="flex-1 relative z-30 -mt-8 flex flex-col items-center justify-center pointer-events-none" style=\{\{ opacity: isProfileOpen \? 0 : 1 \}\}>[\s\S]*?<\/div>\n\n\s*\{\/\* --- MEMBER EDITORIAL/);

if (mBlankStateMatch) {
  let toInsert = `<div className="flex-1 relative z-30 -mt-8">\n${mOriginalCards}\n</div>\n\n      {/* --- MEMBER EDITORIAL`;
  updatedMember = updatedMember.replace(mBlankStateMatch[0], toInsert);
} else {
  console.log("Could not find Member blank state");
}

fs.writeFileSync('src/pages/MemberDashboard.jsx', updatedMember);
console.log('Member updated');

