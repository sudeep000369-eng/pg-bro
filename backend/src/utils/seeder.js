const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
dotenv.config();

const User = require('../models/User');
const Property = require('../models/Property');

mongoose.connect(process.env.MONGO_URI);

const seed = async () => {
  await User.deleteMany();
  await Property.deleteMany();

  const admin = await User.create({ name: 'Admin User', email: 'admin@nobroker.com', phone: '9999999999', password: 'Admin@123', role: 'admin', isVerified: true });
  const owner1 = await User.create({ name: 'Rahul Sharma', email: 'owner1@test.com', phone: '9876543210', password: 'Owner@123', role: 'owner', isVerified: true });
  const owner2 = await User.create({ name: 'Priya Singh', email: 'owner2@test.com', phone: '9876543211', password: 'Owner@123', role: 'owner', isVerified: true });
  const tenant1 = await User.create({ name: 'Amit Kumar', email: 'tenant1@test.com', phone: '9000000001', password: 'Tenant@123', role: 'tenant' });

  const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune'];
  const localities = ['Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield', 'Marathahalli'];

  const props = [];
  for (let i = 0; i < 20; i++) {
    props.push({
      title: `${i % 4 + 1} BHK ${['Apartment', 'Villa', 'House'][i % 3]} in ${localities[i % 5]}`,
      description: 'Well maintained property with all modern amenities. Close to schools, hospitals and shopping centers. Easy access to public transport.',
      type: ['apartment', 'house', 'villa', 'pg'][i % 4],
      listingType: i % 3 === 0 ? 'sale' : 'rent',
      price: i % 3 === 0 ? (50 + i) * 100000 : (10 + i) * 1000,
      deposit: i % 3 !== 0 ? (30 + i) * 1000 : 0,
      area: 800 + i * 50,
      bhk: (i % 4) + 1,
      bathrooms: (i % 3) + 1,
      balconies: i % 3,
      floor: i % 10,
      totalFloors: 10 + (i % 5),
      furnishing: ['unfurnished', 'semi-furnished', 'fully-furnished'][i % 3],
      parking: ['none', 'bike', 'car', 'both'][i % 4],
      address: { street: `${i + 1}th Cross`, locality: localities[i % 5], city: cities[i % 6], state: 'Karnataka', pincode: `56000${i % 9}` },
      amenities: ['gym', 'pool', 'lift', 'security', 'parking'].slice(0, (i % 5) + 1),
      images: [{ url: `https://picsum.photos/seed/${i + 10}/800/500`, public_id: `prop_${i}` }],
      owner: i % 2 === 0 ? owner1._id : owner2._id,
      status: 'active',
      isVerified: true,
      isFeatured: i < 4,
      views: Math.floor(Math.random() * 500)
    });
  }
  await Property.insertMany(props);

  console.log('✅ Database seeded!');
  console.log('Admin: admin@nobroker.com / Admin@123');
  console.log('Owner: owner1@test.com / Owner@123');
  console.log('Tenant: tenant1@test.com / Tenant@123');
  process.exit();
};

seed().catch(err => { console.error(err); process.exit(1); });
