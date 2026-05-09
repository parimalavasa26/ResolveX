import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Complaint from './models/Complaint.js';
import Department from './models/Department.js';

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Complaint.deleteMany({});
    await Department.deleteMany({});
    console.log('Cleared existing data.');

    // Create users
    const users = await User.create([
      { name: 'Parimala', email: 'citizen@resolvex.com', password: 'password123', role: 'citizen', phone: '9876543210' },
      { name: 'Ramesh Kumar', email: 'citizen2@resolvex.com', password: 'password123', role: 'citizen', phone: '9876543211' },
      { name: 'Suresh Officer', email: 'officer@resolvex.com', password: 'password123', role: 'officer', department: 'Municipality', phone: '9876543212' },
      { name: 'Priya Officer', email: 'officer2@resolvex.com', password: 'password123', role: 'officer', department: 'Electricity Department', phone: '9876543213' },
      { name: 'Admin User', email: 'admin@resolvex.com', password: 'password123', role: 'admin', phone: '9876543214' },
      { name: 'Super Admin', email: 'superadmin@resolvex.com', password: 'password123', role: 'super_admin', phone: '9876543215' },
    ]);
    console.log(`Created ${users.length} users.`);

    const citizen1 = users[0];
    const citizen2 = users[1];
    const officer1 = users[2];
    const officer2 = users[3];

    // Create departments
    const departments = await Department.create([
      { name: 'Municipality', description: 'Roads, drainage, and civic maintenance', head: officer1._id, officers: [officer1._id] },
      { name: 'Electricity Department', description: 'Power supply and electrical infrastructure', head: officer2._id, officers: [officer2._id] },
      { name: 'Water Board', description: 'Water supply and sewage', officers: [] },
      { name: 'Police Department', description: 'Law enforcement and public safety', officers: [] },
      { name: 'Health Department', description: 'Public health and sanitation', officers: [] },
      { name: 'Sanitation Department', description: 'Garbage collection and waste management', officers: [] },
    ]);
    console.log(`Created ${departments.length} departments.`);

    // Create complaints
    const complaints = await Complaint.create([
      {
        citizen: citizen1._id,
        title: 'Major Pothole on MG Road',
        description: 'A large pothole approximately 3 feet wide has formed on MG Road near the metro station. It is causing accidents for two-wheelers especially during evening hours.',
        category: 'pothole',
        priority: 'high',
        status: 'in_progress',
        department: 'Municipality',
        assignedOfficer: officer1._id,
        location: { address: 'MG Road, Jubilee Hills, Hyderabad', coordinates: { lat: 17.4326, lng: 78.4071 } },
        aiAnalysis: { sentiment: 'frustrated', urgencyScore: 8.5, summary: 'Severe pothole posing accident risk on a major road.', detectedCategory: 'pothole', isSpam: false, verificationScore: 0.97 },
        history: [
          { status: 'submitted', comment: 'Complaint submitted by citizen.' },
          { status: 'verified', comment: 'AI verified the pothole from uploaded image.' },
          { status: 'assigned', comment: 'Assigned to Municipality - Suresh Officer.' },
          { status: 'in_progress', comment: 'Road repair team dispatched.' }
        ]
      },
      {
        citizen: citizen1._id,
        title: 'Street Light Not Working - Block C',
        description: 'The street light in Block C, near the park entrance, has been non-functional for the past 5 days. The area becomes very dark at night and is unsafe for pedestrians.',
        category: 'electricity',
        priority: 'medium',
        status: 'resolved',
        department: 'Electricity Department',
        assignedOfficer: officer2._id,
        location: { address: 'Block C, Madhapur, Hyderabad', coordinates: { lat: 17.4486, lng: 78.3908 } },
        aiAnalysis: { sentiment: 'concerned', urgencyScore: 6.0, summary: 'Street light failure causing safety concerns at night.', detectedCategory: 'electricity', isSpam: false, verificationScore: 0.92 },
        history: [
          { status: 'submitted', comment: 'Complaint submitted.' },
          { status: 'verified', comment: 'Verified by AI image analysis.' },
          { status: 'assigned', comment: 'Assigned to Electricity Department.' },
          { status: 'in_progress', comment: 'Electrician team dispatched.' },
          { status: 'resolved', comment: 'Street light replaced and functioning.' }
        ]
      },
      {
        citizen: citizen2._id,
        title: 'Garbage Accumulation Near School',
        description: 'Large amounts of garbage have accumulated near the government school entrance in Kondapur. The smell is unbearable and flies are spreading disease risk to children.',
        category: 'garbage',
        priority: 'high',
        status: 'assigned',
        department: 'Sanitation Department',
        location: { address: 'Govt School, Kondapur, Hyderabad', coordinates: { lat: 17.4601, lng: 78.3527 } },
        aiAnalysis: { sentiment: 'angry', urgencyScore: 8.0, summary: 'Health hazard from garbage near a school.', detectedCategory: 'garbage', isSpam: false, verificationScore: 0.94 },
        history: [
          { status: 'submitted', comment: 'Complaint submitted.' },
          { status: 'verified', comment: 'AI verified garbage accumulation.' },
          { status: 'assigned', comment: 'Assigned to Sanitation Department.' }
        ]
      },
      {
        citizen: citizen2._id,
        title: 'Water Pipeline Burst on Road 12',
        description: 'A major water pipeline has burst on Road No. 12, Banjara Hills. Water is flooding the road and wasting drinking water supply. Needs urgent repair.',
        category: 'water_leakage',
        priority: 'emergency',
        status: 'escalated',
        department: 'Water Board',
        location: { address: 'Road No. 12, Banjara Hills, Hyderabad', coordinates: { lat: 17.4156, lng: 78.4347 } },
        aiAnalysis: { sentiment: 'urgent', urgencyScore: 9.5, summary: 'Major pipeline burst causing water wastage and road flooding.', detectedCategory: 'water_leakage', isSpam: false, verificationScore: 0.99 },
        history: [
          { status: 'submitted', comment: 'Emergency complaint submitted.' },
          { status: 'verified', comment: 'Verified as genuine emergency.' },
          { status: 'escalated', comment: 'Auto-escalated due to emergency priority.' }
        ]
      },
      {
        citizen: citizen1._id,
        title: 'Traffic Signal Malfunction at KPHB Junction',
        description: 'The traffic signal at KPHB Junction has been blinking yellow for 3 hours. This is causing major traffic jams and near-miss accidents during rush hour.',
        category: 'traffic',
        priority: 'high',
        status: 'verified',
        department: 'Traffic Police',
        location: { address: 'KPHB Junction, Hyderabad', coordinates: { lat: 17.4841, lng: 78.3851 } },
        aiAnalysis: { sentiment: 'frustrated', urgencyScore: 7.5, summary: 'Traffic signal malfunction causing jams and accident risk.', detectedCategory: 'traffic', isSpam: false, verificationScore: 0.91 },
        history: [
          { status: 'submitted', comment: 'Complaint submitted.' },
          { status: 'verified', comment: 'AI analysis confirmed signal malfunction.' }
        ]
      },
      {
        citizen: citizen1._id,
        title: 'Overflowing Drainage in Ameerpet',
        description: 'The drainage in Ameerpet near the metro station is overflowing and sewage water is flooding the footpath. Causing bad odor and hygiene issues.',
        category: 'other',
        priority: 'medium',
        status: 'submitted',
        department: 'Municipality',
        location: { address: 'Ameerpet Metro Station, Hyderabad', coordinates: { lat: 17.4375, lng: 78.4483 } },
        aiAnalysis: { sentiment: 'disgusted', urgencyScore: 6.5, summary: 'Drainage overflow causing hygiene issues in a busy area.', detectedCategory: 'other', isSpam: false, verificationScore: 0.88 },
        history: [
          { status: 'submitted', comment: 'Complaint submitted.' }
        ]
      },
      {
        citizen: citizen2._id,
        title: 'Illegal Construction Near Lake',
        description: 'Illegal construction activity is happening near Hussain Sagar Lake buffer zone. Heavy machinery is being used at night to avoid detection. This is destroying the lake ecosystem.',
        category: 'public_safety',
        priority: 'high',
        status: 'submitted',
        department: 'Police Department',
        location: { address: 'Hussain Sagar Lake, Hyderabad', coordinates: { lat: 17.4239, lng: 78.4738 } },
        aiAnalysis: { sentiment: 'outraged', urgencyScore: 8.0, summary: 'Illegal construction threatening lake ecosystem.', detectedCategory: 'public_safety', isSpam: false, verificationScore: 0.93 },
        history: [
          { status: 'submitted', comment: 'Anonymous complaint submitted.' }
        ],
        anonymous: true
      },
      {
        citizen: citizen1._id,
        title: 'Stray Dog Menace in Colony',
        description: 'A pack of stray dogs in our colony has become very aggressive. They chased two children yesterday. Need animal control intervention.',
        category: 'public_safety',
        priority: 'medium',
        status: 'resolved',
        department: 'Municipality',
        assignedOfficer: officer1._id,
        location: { address: 'Sri Nagar Colony, Hyderabad', coordinates: { lat: 17.4410, lng: 78.4410 } },
        aiAnalysis: { sentiment: 'fearful', urgencyScore: 6.0, summary: 'Aggressive stray dogs posing risk to children.', detectedCategory: 'public_safety', isSpam: false, verificationScore: 0.87 },
        history: [
          { status: 'submitted', comment: 'Complaint submitted.' },
          { status: 'verified', comment: 'Verified.' },
          { status: 'assigned', comment: 'Assigned to animal control.' },
          { status: 'in_progress', comment: 'Animal control team visiting.' },
          { status: 'resolved', comment: 'Dogs vaccinated and relocated.' }
        ]
      }
    ]);
    console.log(`Created ${complaints.length} complaints.`);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Demo Login Credentials:');
    console.log('  Citizen:     citizen@resolvex.com / password123');
    console.log('  Officer:     officer@resolvex.com / password123');
    console.log('  Admin:       admin@resolvex.com / password123');
    console.log('  Super Admin: superadmin@resolvex.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
