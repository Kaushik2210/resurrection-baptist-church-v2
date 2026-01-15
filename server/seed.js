const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Sermon = require('./models/Sermon');
const Event = require('./models/Event');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB Connected for Seeding');
    
    // Clear existing data
    await User.deleteMany({});
    await Sermon.deleteMany({});
    await Event.deleteMany({});

    console.log('Cleared existing data');

    // Create Admin
    const newAdmin = new User({
        username: 'admin',
        password: 'password123', // In real app, this should be hashed
        role: 'admin'
    });
    await newAdmin.save();
    console.log('Admin user created: admin / password123');

    // Create Sermons
    const sermons = [
        { title: 'Faith Over Fear', preacher: 'Rev. Johnson', topic: 'Faith', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Trusting God in difficult times and overcoming anxiety with scripture.', date: new Date('2024-01-15') },
        { title: 'The Power of Prayer', preacher: 'Pst. David', topic: 'Prayer', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'How prayer changes things and aligns us with God\'s will.', date: new Date('2024-01-08') },
        { title: 'Walking in Love', preacher: 'Rev. Johnson', topic: 'Love', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Loving your neighbor as yourself is the greatest commandment.', date: new Date('2024-01-01') },
        { title: 'Divine Favor', preacher: 'Pst. Mary', topic: 'Grace', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Understanding God\'s favor and how to position yourself for it.', date: new Date('2023-12-25') },
        { title: 'Kingdom Stewardship', preacher: 'Rev. Johnson', topic: 'Service', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Serving God with your time, talent, and treasure.', date: new Date('2023-12-18') },
        { title: 'The Holy Spirit', preacher: 'Pst. David', topic: 'Holy Spirit', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Living a spirit-led life in a modern world.', date: new Date('2023-12-11') },
    ];
    await Sermon.insertMany(sermons);
    console.log('Sermons seeded');

    // Create Events
    const today = new Date();
    const nextSunday = new Date();
    nextSunday.setDate(today.getDate() + (7 - today.getDay()) % 7);
    nextSunday.setHours(9, 0, 0, 0);

    const nextWednesday = new Date();
    nextWednesday.setDate(today.getDate() + (3 + 7 - today.getDay()) % 7);
    nextWednesday.setHours(19, 0, 0, 0);

    const events = [
        {
            title: 'Sunday Worship Service',
            date: nextSunday,
            time: '9:00 AM',
            category: 'Sunday Service',
            description: 'Join us for powerful worship and an inspiring message.'
        },
        {
            title: 'Midweek Bible Study',
            date: nextWednesday,
            time: '7:00 PM',
            category: 'Midweek Service',
            description: 'Deep dive into the scriptures. Open to all.'
        },
        {
            title: 'Choir Practice',
            date: new Date(new Date().setHours(18, 0, 0, 0)), // Today at 6PM
            time: '6:00 PM',
            category: 'Choir Practice',
            description: 'Rehearsal for the upcoming Sunday service.'
        },
        {
            title: 'Community Outreach',
            date: new Date(new Date().setDate(new Date().getDate() + 10)),
            time: '10:00 AM',
            category: 'Event',
            description: 'Feeding the homeless in downtown Nashville.'
        }
    ];
    await Event.insertMany(events);
    console.log('Events seeded');
    
    process.exit();
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
