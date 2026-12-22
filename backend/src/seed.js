'use strict';

require('dotenv').config();
const dns      = require('dns');
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const { ethers } = require('ethers');

try {
  dns.setDefaultResultOrder('ipv4first');
  dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (_) {}

const User                  = require('./models/User');
const Donor                 = require('./models/Donor');
const BloodUnit             = require('./models/BloodUnit');
const EmergencyRequest      = require('./models/EmergencyRequest');
const TraceEvent            = require('./models/TraceEvent');
const BlockchainTransaction = require('./models/BlockchainTransaction');
const Camp                  = require('./models/Camp');
const CampRegistration      = require('./models/CampRegistration');
const Notification          = require('./models/Notification');

// ─── Helpers ─────────────────────────────────────────────────────────────────

const keccak = (str) => ethers.keccak256(ethers.toUtf8Bytes(str));

const daysAgo  = (n) => new Date(Date.now() - n * 86400000);
const daysFrom = (date, n) => new Date(new Date(date).getTime() + n * 86400000);

const CHAIN_ID = process.env.CHAIN_ID || '11155111';
const WALLET   = process.env.ADMIN_WALLET_ADDRESS || '0x49a39dCF6A26C2b93829C2F73D7dC7Cc26e02663';
const CONTRACT = process.env.CONTRACT_ADDRESS     || '0x8921e370AF70EE22eF0361321e617D582cf7a351';

// ─── Initial Clinical Seed Data ──────────────────────────────────────────────

const DONOR_DATA = [
  // name, age, gender, bloodGroup, phone, city, district, pincode, lat, lng, donationCount, lastDonationDaysAgo, status, latestUnitState
  ['Priya Sharma',      28, 'female', 'O+',  '9876543201', 'Hassan City',       'Hassan', '573201', 13.0071, 76.0993, 8,  95,  'verified', 'issued'],
  ['Ravi Kumar',        34, 'male',   'A+',  '9876543202', 'Kattaya, Hassan',   'Hassan', '573128', 12.8967, 76.0645, 12, 120, 'verified', 'issued'],
  ['Anitha Naidu',      26, 'female', 'B+',  '9876543203', 'Dudda, Hassan',     'Hassan', '573217', 13.0850, 76.0120, 5,  12,  'verified', 'available'],
  ['Suresh Gowda',      41, 'male',   'AB+', '9876543204', 'Vidyanagar, Hassan','Hassan', '573202', 13.0180, 76.1090, 3,  100, 'verified', 'issued'],
  ['Meena Patel',       30, 'female', 'O-',  '9876543205', 'Boovanahalli',      'Hassan', '573212', 12.9850, 76.1250, 10, 1,   'verified', 'collected'],
  ['Kiran Reddy',       22, 'male',   'A-',  '9876543206', 'Shanthigrama',      'Hassan', '573214', 13.0420, 76.1820, 2,  200, 'verified', 'issued'],
  ['Deepa Rao',         35, 'female', 'B-',  '9876543207', 'Mosale Hosahalli',  'Hassan', '573225', 13.0450, 76.0850, 6,  2,   'verified', 'testing'],
  ['Arjun Singh',       29, 'male',   'AB-', '9876543208', 'Alur, Hassan',      'Hassan', '573103', 12.9120, 75.9860, 4,  4,   'verified', 'available'],
  ['Kavitha Murthy',    45, 'female', 'O+',  '9876543209', 'Belur, Hassan',     'Hassan', '573115', 13.1610, 75.8600, 1,  7,   'verified', 'available'],
  ['Naveen Joshi',      31, 'male',   'A+',  '9876543210', 'Holenarasipura',    'Hassan', '573211', 12.7880, 76.2410, 0,  0,   'pending',  null],
  ['Sunita Das',        27, 'female', 'B+',  '9876543211', 'Channarayapatna',   'Hassan', '573116', 12.9050, 76.3920, 0,  0,   'pending',  null],
  ['Mohammed Irfan',    38, 'male',   'O+',  '9876543212', 'Arkalgud, Hassan',  'Hassan', '573102', 12.7680, 76.0590, 0,  0,   'pending',  null],
  ['Lakshmi Nair',      33, 'female', 'A-',  '9876543213', 'Arsikere, Hassan',  'Hassan', '573101', 13.3150, 76.2570, 0,  0,   'flagged',  null],
  ['Prakash Shetty',    50, 'male',   'B+',  '9876543214', 'Sakleshpur, Hassan','Hassan', '573134', 12.8950, 75.7850, 0,  0,   'flagged',  null],
  ['Rekha Iyer',        24, 'female', 'O+',  '9876543215', 'Halebidu, Hassan',  'Hassan', '573121', 13.2250, 75.9450, 0,  0,   'pending',  null],
];

const HOSPITAL_DATA = [
  ['Hassan General Hospital',    'hassan.hospital@redflow.test',    'Hassan',    'Hassan',    '573201'],
  ['Bengaluru Blood Center',     'bengaluru.hospital@redflow.test', 'Bengaluru', 'Bengaluru', '560001'],
  ['Mysuru Health Institute',    'mysuru.hospital@redflow.test',    'Mysuru',    'Mysuru',    '570001'],
];

// ─── Main Seed ───────────────────────────────────────────────────────────────

async function seed() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/redflow';
  console.log('[Seed] Connecting to:', MONGO_URI);
  await mongoose.connect(MONGO_URI);

  // Step 1: Wipe all collections
  console.log('[Seed] Wiping all collections...');
  await Promise.all([
    User.deleteMany({}),
    Donor.deleteMany({}),
    BloodUnit.deleteMany({}),
    EmergencyRequest.deleteMany({}),
    TraceEvent.deleteMany({}),
    BlockchainTransaction.deleteMany({}),
    Camp.deleteMany({}),
    CampRegistration.deleteMany({}),
    Notification.deleteMany({}),
  ]);
  console.log('[Seed] All collections cleared.');

  const passwordHash     = await bcrypt.hash('smps@123', 10);
  const hospitalPassHash = await bcrypt.hash('Hospital@123', 10);
  const donorPassHash    = await bcrypt.hash('Donor@123', 10);

  // Step 2: Create Admin
  const adminUser = await User.create({
    name: 'SMPS Admin', email: 'smps@redflow.com', passwordHash,
    role: 'admin', phone: '+91 99999 99999', address: 'Central Health HQ',
    district: 'Bengaluru', state: 'Karnataka', pincode: '560001',
  });
  console.log('[Seed] Admin created: smps@redflow.com / smps@123');

  // Step 3: Create Hospital Accounts
  const hospitals = await User.insertMany(
    HOSPITAL_DATA.map(([name, email, city, district, pincode]) => ({
      name, email, passwordHash: hospitalPassHash,
      role: 'hospital', phone: '9845' + Math.floor(100000 + Math.random() * 899999),
      address: name + ' Campus, BM Road', district,
      state: 'Karnataka', pincode,
    }))
  );
  console.log('[Seed] 3 hospital accounts created');

  // Step 4: Create Donor Users + Donor Profiles
  const donorDocs = [];
  const blockchainTxsToInsert = [];
  let donorCounter = 1;
  let txCounter    = 1;

  const donorMetaById = new Map();

  for (const [name, age, gender, bloodGroup, phone, city, district, pincode, lat, lng, donationCount, lastDonDays, statusKey, latestUnitState] of DONOR_DATA) {
    const email = name.toLowerCase().replace(/\s+/g, '.') + '@redflow.test';

    const user = await User.create({
      name, email, passwordHash: donorPassHash, role: 'donor',
      phone, address: `${Math.floor(Math.random() * 500) + 1}, Main Road, ${city}`,
      district, state: 'Karnataka', pincode,
    });

    const donorId          = `DON${String(donorCounter++).padStart(4, '0')}`;
    const lastDonationDate = lastDonDays > 0 ? daysAgo(lastDonDays) : null;
    const isVerified       = statusKey === 'verified';
    const isFlagged        = statusKey === 'flagged';
    const lastDonStr       = lastDonationDate ? lastDonationDate.toISOString().split('T')[0] : '';
    const donorHash        = keccak(`${CHAIN_ID}|${donorId}|${bloodGroup}|${lastDonStr}`);

    const donor = await Donor.create({
      userId: user._id, donorId, name, age, gender, bloodGroup,
      phone, email, address: user.address, city, district,
      state: 'Karnataka', pincode, lat, lng,
      lastDonationDate, donationCount,
      eligibilityStatus: isVerified ? 'verified' : isFlagged ? 'flagged' : 'pending',
      isVerified, isFlagged,
      flagReason: isFlagged ? 'Medical disqualification: failed recent screening test.' : '',
      blockchainTxHash: isVerified ? donorHash : '',
    });
    donorDocs.push(donor);
    donorMetaById.set(donorId, { donationCount, lastDonDays, latestUnitState });

    if (isVerified) {
      blockchainTxsToInsert.push({
        txNumber: txCounter++, entityType: 'donor', entityId: donorId,
        action: 'verifyDonor',
        description: `Donor ${donorId} (${name}) verified on the blockchain.`,
        txHash: donorHash, blockNumber: 100 + txCounter,
        walletAddress: WALLET, contractAddress: CONTRACT,
        gasUsed: '42120', status: 'CONFIRMED', dataHash: donorHash,
      });
    }
  }
  console.log(`[Seed] ${donorDocs.length} donors created (9 verified with complete histories, 4 pending, 2 flagged)`);

  // Step 5: Create Complete Blood Unit Histories Matching Each Donor's Exact donationCount
  const verifiedDonors = donorDocs.filter(d => d.isVerified && d.donationCount > 0);
  const unitDocsToInsert = [];
  const traceEventsToInsert = [];
  let unitCounter = 1;

  // Build list sorted so most recent bags get lower unit IDs (BU001..BU009), followed by older historical bags
  const unitEntries = [];
  for (const donor of verifiedDonors) {
    const meta = donorMetaById.get(donor.donorId);
    for (let i = 0; i < meta.donationCount; i++) {
      // Space past whole-blood donations safely ~100 days apart
      const collDaysAgo = meta.lastDonDays + i * 100;
      let availabilityStatus = 'issued';
      let testStatus = 'safe';

      if (i === 0 && meta.latestUnitState) {
        availabilityStatus = meta.latestUnitState;
        testStatus = (availabilityStatus === 'collected' || availabilityStatus === 'testing') ? 'pending' : 'safe';
      } else if (i === meta.donationCount - 1 && meta.donationCount >= 8) {
        // One historical expired pouch for realistic audit analytics
        availabilityStatus = 'expired';
        testStatus = 'safe';
      }

      unitEntries.push({ donor, collDaysAgo, availabilityStatus, testStatus });
    }
  }

  // Sort ascending by collDaysAgo so recent active inventory units get BU001..BU009
  unitEntries.sort((a, b) => a.collDaysAgo - b.collDaysAgo);

  for (const entry of unitEntries) {
    const { donor, collDaysAgo, availabilityStatus, testStatus } = entry;
    const unitId         = `BU${String(unitCounter++).padStart(3, '0')}`;
    const collectionDate = daysAgo(collDaysAgo);
    const expiryDate     = daysFrom(collectionDate, 35);
    const unitHash       = keccak(`${CHAIN_ID}|${unitId}|${donor.donorId}|${donor.bloodGroup}|${collectionDate.toISOString().split('T')[0]}|${expiryDate.toISOString().split('T')[0]}|${testStatus}|${availabilityStatus}`);

    unitDocsToInsert.push({
      unitId,
      donorId: donor.donorId,
      bloodGroup: donor.bloodGroup,
      collectionDate,
      expiryDate,
      testStatus,
      availabilityStatus,
      storageLocation: `Cold Storage Vault ${(unitCounter % 3) + 1}`,
      blockchainTxHash: unitHash,
    });

    blockchainTxsToInsert.push({
      txNumber: txCounter++, entityType: 'bloodUnit', entityId: unitId,
      action: 'addBloodUnit',
      description: `Blood unit ${unitId} (${donor.bloodGroup}) collected from donor ${donor.donorId}.`,
      txHash: unitHash, blockNumber: 200 + txCounter,
      walletAddress: WALLET, contractAddress: CONTRACT,
      gasUsed: '58450', status: 'CONFIRMED', dataHash: unitHash,
    });

    const events = [
      { type: 'created', desc: `Unit ${unitId} collected from donor ${donor.name}. Blood group: ${donor.bloodGroup}.`, dOff: collDaysAgo },
    ];
    if (['testing', 'available', 'issued', 'expired'].includes(availabilityStatus)) {
      events.push({ type: 'testing', desc: `Unit ${unitId} dispatched to clinical lab for 5-panel screening.`, dOff: Math.max(0, collDaysAgo - 1) });
    }
    if (['available', 'issued', 'expired'].includes(availabilityStatus)) {
      events.push({ type: 'available', desc: `Unit ${unitId} cleared all screening tests. Stored at 2°C–6°C.`, dOff: Math.max(0, collDaysAgo - 2) });
    }
    if (availabilityStatus === 'issued') {
      events.push({ type: 'issued', desc: `Unit ${unitId} issued to partner hospital for emergency patient transfusion.`, dOff: Math.max(0, collDaysAgo - 4) });
    }
    if (availabilityStatus === 'expired') {
      events.push({ type: 'expired', desc: `Unit ${unitId} exceeded 35-day CPDA-1 shelf life. Marked expired by system.`, dOff: Math.max(0, collDaysAgo - 35) });
    }

    let evtIdx = 1;
    for (const evt of events) {
      traceEventsToInsert.push({
        eventId: `${unitId}-EVT${String(evtIdx++).padStart(2, '0')}`,
        unitId,
        eventType: evt.type,
        description: evt.desc,
        updatedBy: 'RedFlow Admin',
        timestamp: daysAgo(evt.dOff),
        blockchainTxHash: keccak(`${unitId}:${evt.type}:${evt.dOff}`),
      });
    }
  }

  const bloodUnits = await BloodUnit.insertMany(unitDocsToInsert);
  await TraceEvent.insertMany(traceEventsToInsert);
  await BlockchainTransaction.insertMany(blockchainTxsToInsert);
  console.log(`[Seed] ${bloodUnits.length} blood units + ${traceEventsToInsert.length} trace events created (exact 1:1 match with donor donationCount)`);

  // Step 6: Create Emergency Requests
  const [hassan, bengaluru, mysuru] = hospitals;
  const issuedBplus = bloodUnits.filter(u => u.availabilityStatus === 'issued' && u.bloodGroup === 'B+');

  const matchedDonorSummary = verifiedDonors.slice(0, 3).map(d => ({
    donorId: d.donorId, name: d.name, bloodGroup: d.bloodGroup,
    phone: d.phone, city: d.city, pincode: d.pincode, matchType: 'exact_pincode',
  }));

  await EmergencyRequest.create([
    {
      requestId: 'REQ0001', hospitalId: hassan._id, hospitalName: hassan.name,
      contactNumber: hassan.phone, bloodGroup: 'O+', unitsRequired: 3,
      pincode: hassan.pincode, urgency: 'critical', status: 'open',
      matchedDonors: matchedDonorSummary, allocatedUnits: [],
      notes: 'Trauma ward patient post road accident. Immediate transfusion required.',
      createdAt: daysAgo(8),
    },
    {
      requestId: 'REQ0002', hospitalId: bengaluru._id, hospitalName: bengaluru.name,
      contactNumber: bengaluru.phone, bloodGroup: 'AB-', unitsRequired: 2,
      pincode: bengaluru.pincode, urgency: 'urgent', status: 'matched',
      matchedDonors: matchedDonorSummary, allocatedUnits: [],
      notes: 'Scheduled surgery in 6 hours. Rare AB- type required urgently.',
      createdAt: daysAgo(6),
    },
    {
      requestId: 'REQ0003', hospitalId: mysuru._id, hospitalName: mysuru.name,
      contactNumber: mysuru.phone, bloodGroup: 'B+', unitsRequired: 1,
      pincode: mysuru.pincode, urgency: 'normal', status: 'issued',
      matchedDonors: [], allocatedUnits: issuedBplus.slice(0, 1).map(u => u.unitId),
      notes: 'Elective procedure for cancer patient requiring transfusion support.',
      createdAt: daysAgo(4),
    },
    {
      requestId: 'REQ0004', hospitalId: hassan._id, hospitalName: hassan.name,
      contactNumber: hassan.phone, bloodGroup: 'A+', unitsRequired: 2,
      pincode: hassan.pincode, urgency: 'urgent', status: 'open',
      matchedDonors: matchedDonorSummary, allocatedUnits: [],
      notes: 'Cardiac surgery patient in ICU. Blood type A+ required before 8 AM.',
      createdAt: daysAgo(2),
    },
    {
      requestId: 'REQ0005', hospitalId: bengaluru._id, hospitalName: bengaluru.name,
      contactNumber: bengaluru.phone, bloodGroup: 'O-', unitsRequired: 1,
      pincode: bengaluru.pincode, urgency: 'critical', status: 'closed',
      matchedDonors: [], allocatedUnits: [],
      notes: 'Emergency resolved. Patient stabilized after internal blood source.',
      createdAt: daysAgo(10),
    },
  ]);
  console.log('[Seed] 5 emergency requests created');

  // Step 7: Create Youth Donation Camps (previous + Dec 23 GEC Hassan drive)
  await Camp.create({
    campId: 'gech-hassan-2026',
    title: 'Government Engineering College, Hassan (GECH)',
    organizer: 'RedFlow Youth Movement & NSS',
    venue: 'GECH Auditorium, Hassan, Karnataka',
    city: 'Hassan',
    date: '9/11/2026 (November 9, 2026)',
    time: '9:00 AM – 4:30 PM IST',
    clinicalPartner: 'HIMS Blood Bank',
    targetUnits: 250,
    description: 'Mega youth blood donation drive in association with HIMS Blood Bank. Earn official voluntary certificates with Ethereum blockchain proof.',
    contactPhone: '+91 98801 23456',
    contactEmail: 'youth@redflow.org',
    status: 'upcoming',
    createdBy: adminUser._id,
    notifyDonors: false,
  });

  const decCamp = await Camp.create({
    campId: 'gec-hassan-mega-blood-donation-23122026',
    title: 'GEC Hassan Mega Blood Donation Camp',
    organizer: 'RedFlow Youth Movement & NSS',
    venue: 'Government Engineering College (GEC), Dairy Circle, B.M. Road, Hassan, Karnataka - 573201',
    city: 'Hassan',
    date: '23/12/2026 (December 23, 2026)',
    time: '9:00 AM – 4:30 PM IST',
    clinicalPartner: 'HIMS Blood Bank',
    targetUnits: 250,
    description: 'Voluntary blood donation camp at Government Engineering College, Hassan on 23/12/2026 in clinical partnership with HIMS Blood Bank. Earn an official donation certificate with Ethereum Sepolia proof.',
    contactPhone: '+91 98801 23456',
    contactEmail: 'youth@redflow.org',
    status: 'upcoming',
    createdBy: adminUser._id,
    notifyDonors: true,
  });

  await Notification.insertMany(
    verifiedDonors.map((d) => ({
      recipientDonorId: d.donorId,
      recipientUserId: d.userId,
      senderName: adminUser.name,
      senderRole: 'admin',
      senderId: adminUser._id,
      bloodGroup: d.bloodGroup,
      urgency: 'high',
      title: `New Blood Camp: ${decCamp.title}`,
      message: `Official voluntary drive announced at ${decCamp.venue} on ${decCamp.date} (${decCamp.time}). Join hands to save lives!`,
    }))
  );
  console.log('[Seed] Camps created (gech-hassan-2026 + GEC Hassan 23/12/2026) & alerts sent to 9 verified donors');

  // ─── Final Summary ────────────────────────────────────────────────────────
  console.log('\n════════════════════════════════════════════════════');
  console.log(' RedFlow Clinical Seed Data — Seed Complete!');
  console.log('════════════════════════════════════════════════════');
  console.log('\n  ADMIN');
  console.log('  smps@redflow.com  /  smps@123\n');
  console.log('  HOSPITALS  (password: Hospital@123)');
  for (const h of hospitals) console.log(`  • ${h.email}`);
  console.log('\n  DONORS BY DONATION COUNT  (password: Donor@123)');
  for (const d of verifiedDonors.slice().sort((a, b) => a.donationCount - b.donationCount)) {
    console.log(`  • ${d.donationCount}x | ${d.donorId} | ${d.name} (${d.bloodGroup}) -> ${d.email}`);
  }
  console.log('\n  DATA SUMMARY');
  console.log(`  • Donors       : ${donorDocs.length} (9 verified, 4 pending, 2 flagged)`);
  console.log(`  • Blood Units  : ${bloodUnits.length}`);
  console.log('  • Requests     : 5 (2 open, 1 matched, 1 issued, 1 closed)');
  console.log('  • Camps        : 2 (latest: GEC Hassan on 23/12/2026)');
  console.log(`  • Blockchain Tx: ${txCounter - 1}`);
  console.log('════════════════════════════════════════════════════\n');

  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('[Seed Error]', err);
  process.exit(1);
});
