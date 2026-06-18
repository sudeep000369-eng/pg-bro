const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const Property = require('../models/Property');

mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
  await User.deleteMany();
  await Property.deleteMany();

  const admin = await User.create({ name: 'Admin User', email: 'admin@pgbro.com', phone: '9999999999', password: 'Admin@123', role: 'admin', isVerified: true });
  const owner1 = await User.create({ name: 'Rahul Sharma', email: 'owner1@test.com', phone: '9876543210', password: 'Owner@123', role: 'owner', isVerified: true });
  const owner2 = await User.create({ name: 'Priya Singh', email: 'owner2@test.com', phone: '9876543211', password: 'Owner@123', role: 'owner', isVerified: true });
  const owner3 = await User.create({ name: 'Vikram Nair', email: 'owner3@test.com', phone: '9876543212', password: 'Owner@123', role: 'owner', isVerified: true });
  const tenant1 = await User.create({ name: 'Amit Kumar', email: 'tenant1@test.com', phone: '9000000001', password: 'Tenant@123', role: 'tenant' });

  const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune', 'Chennai'];
  const localities = {
    Bangalore: ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Marathahalli', 'BTM Layout', 'Bellandur'],
    Mumbai: ['Andheri West', 'Bandra', 'Powai', 'Vikhroli', 'Thane'],
    Delhi: ['Lajpat Nagar', 'Karol Bagh', 'Dwarka', 'Rohini', 'Saket'],
    Hyderabad: ['Hitech City', 'Madhapur', 'Gachibowli', 'Kondapur', 'Jubilee Hills'],
    Pune: ['Kothrud', 'Wakad', 'Hinjewadi', 'Viman Nagar', 'Kalyani Nagar'],
    Chennai: ['Anna Nagar', 'T Nagar', 'OMR', 'Velachery', 'Adyar']
  };

  const pgs = [
    // BOYS PGs
    { title: 'Sunshine Boys PG - Koramangala', pgType: 'boys', city: 'Bangalore', locality: 'Koramangala', price: 7500, priceDouble: 5500, priceTriple: 4500, deposit: 15000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double', 'triple'], amenities: ['wifi', 'geyser', 'power-backup', 'security', 'cctv', 'common-bathroom', 'water-purifier', 'house-keeping'], nearby: ['metro', 'market', 'restaurant'], curfewTime: '11:00 PM', totalRooms: 20, totalBeds: 45, owner: owner1._id, isFeatured: true },
    { title: 'Green Nest Boys PG - HSR Layout', pgType: 'boys', city: 'Bangalore', locality: 'HSR Layout', price: 8000, priceDouble: 6000, priceTriple: 5000, deposit: 16000, mealsIncluded: true, mealTypes: ['breakfast', 'lunch', 'dinner'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'tv', 'power-backup', 'security', 'gym', 'attached-bathroom'], nearby: ['metro', 'bus-stop', 'market', 'it-park'], curfewTime: '11:30 PM', totalRooms: 15, totalBeds: 25, owner: owner2._id, isFeatured: true },
    { title: 'Urban Stay Boys PG - Indiranagar', pgType: 'boys', city: 'Bangalore', locality: 'Indiranagar', price: 9500, priceDouble: 7000, deposit: 20000, mealsIncluded: false, roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'power-backup', 'cctv', 'study-room', 'attached-bathroom', 'kitchen-access'], nearby: ['metro', 'market', 'restaurant', 'bus-stop'], curfewTime: '', totalRooms: 12, totalBeds: 18, owner: owner3._id, isFeatured: false },
    { title: 'Budget Boys PG - BTM Layout', pgType: 'boys', city: 'Bangalore', locality: 'BTM Layout', price: 5500, priceDouble: 4000, priceTriple: 3500, priceDorm: 2800, deposit: 10000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double', 'triple', 'dormitory'], amenities: ['wifi', 'geyser', 'power-backup', 'cctv', 'common-bathroom', 'house-keeping'], nearby: ['bus-stop', 'market', 'college'], curfewTime: '10:30 PM', totalRooms: 30, totalBeds: 80, owner: owner1._id },
    { title: 'Pro Boys Hostel - Marathahalli', pgType: 'boys', city: 'Bangalore', locality: 'Marathahalli', price: 6500, priceDouble: 5000, deposit: 13000, mealsIncluded: true, mealTypes: ['all-meals'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'tv', 'security', 'cctv', 'gym', 'study-room', 'attached-bathroom'], nearby: ['bus-stop', 'it-park', 'restaurant'], curfewTime: '11:00 PM', totalRooms: 18, totalBeds: 30, owner: owner2._id, isFeatured: true },

    // GIRLS PGs
    { title: 'Pink Pearl Girls PG - Koramangala', pgType: 'girls', city: 'Bangalore', locality: 'Koramangala', price: 8000, priceDouble: 6000, deposit: 16000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'tv', 'power-backup', 'security', 'cctv', 'attached-bathroom', 'water-purifier'], nearby: ['metro', 'market', 'restaurant', 'hospital'], curfewTime: '10:00 PM', totalRooms: 16, totalBeds: 28, owner: owner3._id, isFeatured: true },
    { title: 'Serene Girls PG - Indiranagar', pgType: 'girls', city: 'Bangalore', locality: 'Indiranagar', price: 9000, priceDouble: 7000, deposit: 18000, mealsIncluded: true, mealTypes: ['all-meals'], roomType: ['single', 'double', 'triple'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'security', 'cctv', 'gym', 'attached-bathroom', 'house-keeping', 'water-purifier'], nearby: ['metro', 'market', 'restaurant', 'bus-stop'], curfewTime: '10:30 PM', totalRooms: 14, totalBeds: 25, owner: owner1._id, isFeatured: true },
    { title: 'Safe Haven Girls Hostel - HSR Layout', pgType: 'girls', city: 'Bangalore', locality: 'HSR Layout', price: 7000, priceDouble: 5500, priceTriple: 4500, deposit: 14000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double', 'triple'], amenities: ['wifi', 'geyser', 'washing-machine', 'power-backup', 'security', 'cctv', 'common-bathroom', 'house-keeping'], nearby: ['metro', 'bus-stop', 'market', 'college'], curfewTime: '10:00 PM', totalRooms: 22, totalBeds: 50, owner: owner2._id },
    { title: 'Comfort Girls PG - Bellandur', pgType: 'girls', city: 'Bangalore', locality: 'Bellandur', price: 8500, priceDouble: 6500, deposit: 17000, mealsIncluded: false, roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'power-backup', 'security', 'cctv', 'attached-bathroom', 'kitchen-access', 'water-purifier'], nearby: ['bus-stop', 'it-park', 'restaurant', 'market'], curfewTime: '11:00 PM', totalRooms: 10, totalBeds: 16, owner: owner3._id },

    // CO-LIVING
    { title: 'CoLive Studio - Whitefield', pgType: 'colive', city: 'Bangalore', locality: 'Whitefield', price: 12000, priceDouble: 9000, deposit: 25000, mealsIncluded: false, roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'power-backup', 'security', 'cctv', 'gym', 'study-room', 'terrace', 'lift', 'attached-bathroom', 'kitchen-access', 'water-purifier'], nearby: ['metro', 'bus-stop', 'market', 'it-park', 'restaurant'], curfewTime: '', totalRooms: 25, totalBeds: 35, owner: owner1._id, isFeatured: true, guestAllowed: true, cookingAllowed: true },
    { title: 'Zolo CoLive - Marathahalli', pgType: 'colive', city: 'Bangalore', locality: 'Marathahalli', price: 10500, priceDouble: 8000, deposit: 21000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'tv', 'power-backup', 'cctv', 'gym', 'study-room', 'attached-bathroom', 'water-purifier', 'house-keeping'], nearby: ['bus-stop', 'it-park', 'restaurant', 'market'], curfewTime: '', totalRooms: 20, totalBeds: 30, owner: owner2._id, isFeatured: true, guestAllowed: true },
    { title: 'Stanza Living - HSR Layout', pgType: 'colive', city: 'Bangalore', locality: 'HSR Layout', price: 11000, priceDouble: 8500, deposit: 22000, mealsIncluded: true, mealTypes: ['all-meals'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'power-backup', 'security', 'cctv', 'gym', 'study-room', 'terrace', 'lift', 'attached-bathroom', 'kitchen-access', 'house-keeping'], nearby: ['metro', 'bus-stop', 'market', 'it-park'], curfewTime: '', totalRooms: 30, totalBeds: 45, owner: owner3._id, isFeatured: true, guestAllowed: true },

    // Mumbai PGs
    { title: 'Boys PG in Andheri West', pgType: 'boys', city: 'Mumbai', locality: 'Andheri West', price: 9000, priceDouble: 7000, deposit: 18000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'power-backup', 'security', 'cctv'], nearby: ['metro', 'bus-stop', 'market'], curfewTime: '11:00 PM', totalRooms: 12, totalBeds: 20, owner: owner1._id },
    { title: 'Girls PG in Bandra', pgType: 'girls', city: 'Mumbai', locality: 'Bandra', price: 12000, priceDouble: 9000, deposit: 24000, mealsIncluded: true, mealTypes: ['all-meals'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'security', 'cctv', 'attached-bathroom'], nearby: ['metro', 'bus-stop', 'market', 'hospital'], curfewTime: '10:00 PM', totalRooms: 10, totalBeds: 16, owner: owner2._id, isFeatured: true },
    { title: 'CoLive Powai - Tech Hub', pgType: 'colive', city: 'Mumbai', locality: 'Powai', price: 15000, priceDouble: 11000, deposit: 30000, mealsIncluded: false, roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'security', 'cctv', 'gym', 'study-room', 'lift', 'attached-bathroom', 'kitchen-access'], nearby: ['bus-stop', 'it-park', 'market', 'restaurant'], curfewTime: '', totalRooms: 20, totalBeds: 30, owner: owner3._id, isFeatured: true, guestAllowed: true, cookingAllowed: true },

    // Hyderabad
    { title: 'Boys PG in Hitech City', pgType: 'boys', city: 'Hyderabad', locality: 'Hitech City', price: 7000, priceDouble: 5500, deposit: 14000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double', 'triple'], amenities: ['wifi', 'ac', 'geyser', 'power-backup', 'security', 'cctv', 'attached-bathroom'], nearby: ['metro', 'bus-stop', 'it-park', 'restaurant'], curfewTime: '11:00 PM', totalRooms: 20, totalBeds: 40, owner: owner1._id },
    { title: 'Girls PG in Madhapur', pgType: 'girls', city: 'Hyderabad', locality: 'Madhapur', price: 8000, priceDouble: 6000, deposit: 16000, mealsIncluded: true, mealTypes: ['all-meals'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'tv', 'security', 'cctv', 'attached-bathroom', 'house-keeping'], nearby: ['metro', 'bus-stop', 'it-park', 'market'], curfewTime: '10:30 PM', totalRooms: 15, totalBeds: 25, owner: owner2._id, isFeatured: true },
    { title: 'CoLive Gachibowli - IT Zone', pgType: 'colive', city: 'Hyderabad', locality: 'Gachibowli', price: 11000, priceDouble: 8500, deposit: 22000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'power-backup', 'cctv', 'gym', 'study-room', 'attached-bathroom', 'kitchen-access'], nearby: ['bus-stop', 'it-park', 'restaurant', 'market'], curfewTime: '', totalRooms: 18, totalBeds: 28, owner: owner3._id, isFeatured: true, guestAllowed: true },

    // Pune
    { title: 'Hinjewadi Boys PG - IT Park', pgType: 'boys', city: 'Pune', locality: 'Hinjewadi', price: 7500, priceDouble: 5800, deposit: 15000, mealsIncluded: true, mealTypes: ['breakfast', 'dinner'], roomType: ['single', 'double'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'power-backup', 'cctv', 'attached-bathroom'], nearby: ['bus-stop', 'it-park', 'restaurant'], curfewTime: '11:00 PM', totalRooms: 16, totalBeds: 28, owner: owner1._id },
    { title: 'Viman Nagar Girls PG', pgType: 'girls', city: 'Pune', locality: 'Viman Nagar', price: 8500, priceDouble: 6500, deposit: 17000, mealsIncluded: true, mealTypes: ['all-meals'], roomType: ['single', 'double', 'triple'], amenities: ['wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'security', 'cctv', 'common-bathroom', 'house-keeping'], nearby: ['bus-stop', 'market', 'hospital', 'college'], curfewTime: '10:00 PM', totalRooms: 18, totalBeds: 35, owner: owner2._id },
  ];

  const seedPGs = pgs.map((pg, i) => ({
    ...pg,
    state: { Bangalore: 'Karnataka', Mumbai: 'Maharashtra', Delhi: 'Delhi', Hyderabad: 'Telangana', Pune: 'Maharashtra', Chennai: 'Tamil Nadu' }[pg.city] || 'Karnataka',
    address: { street: `${i + 1}th Cross`, locality: pg.locality, city: pg.city, state: { Bangalore: 'Karnataka', Mumbai: 'Maharashtra', Delhi: 'Delhi', Hyderabad: 'Telangana', Pune: 'Maharashtra', Chennai: 'Tamil Nadu' }[pg.city], pincode: `56000${i % 9}` },
    images: [{ url: `https://picsum.photos/seed/${i + 100}/800/500`, public_id: `pg_${i}` }],
    status: 'active',
    isVerified: true,
    views: Math.floor(Math.random() * 800) + 50,
    description: `${pg.title} offers comfortable and safe accommodation with all modern amenities. Located in the heart of ${pg.locality}, ${pg.city}, this PG is well-connected to major IT parks, colleges, and markets. ${pg.mealsIncluded ? 'Home-cooked meals are provided.' : 'Self-cooking is available.'} ${pg.pgType === 'girls' ? 'Ladies-only accommodation with 24/7 security.' : ''} ${pg.pgType === 'colive' ? 'Co-living space with a vibrant community of working professionals.' : ''}`
  }));

  for (const pg of seedPGs) {
    const { city, state, ...rest } = pg;
    await Property.create(rest);
  }

  console.log('✅ PG BRO Database seeded with PG listings!');
  console.log('Admin: admin@pgbro.com / Admin@123');
  console.log('Owner: owner1@test.com / Owner@123');
  console.log('Tenant: tenant1@test.com / Tenant@123');
  process.exit();
};

seed().catch(err => { console.error(err); process.exit(1); });
