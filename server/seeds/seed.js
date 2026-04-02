const sequelize = require('../config/database');
const { Area, SME, Product, Resident, Vote } = require('../models');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('✓ Database synced (tables recreated)');

    // --- Areas ---
    const areas = await Area.bulkCreate([
      { name: 'Camden' },
      { name: 'Shoreditch' },
      { name: 'Brixton' },
      { name: 'Hackney' },
      { name: 'Notting Hill' },
    ]);
    console.log('✓ Areas seeded');

    // --- SMEs ---
    const smes = await SME.bulkCreate([
      { name: 'Artisan Studios', contact: 'artisan@culture.co.uk', portfolio_link: 'https://artisanstudios.co.uk' },
      { name: 'Heritage Music Academy', contact: 'info@heritagemusic.co.uk', portfolio_link: 'https://heritagemusic.co.uk' },
      { name: 'Clay & Craft Workshop', contact: 'hello@claycraft.co.uk', portfolio_link: 'https://claycraft.co.uk' },
      { name: 'Wellness Hub London', contact: 'support@wellnesshub.co.uk', portfolio_link: 'https://wellnesshub.co.uk' },
      { name: 'Urban Dance Collective', contact: 'dance@urbancollective.co.uk', portfolio_link: 'https://urbancollective.co.uk' },
    ]);
    console.log('✓ SMEs seeded');

    // --- Products ---
    const products = await Product.bulkCreate([
      { sme_id: smes[0].id, name: 'Art Classes', description: 'Weekly painting and drawing sessions for all skill levels. Explore watercolour, acrylics, and charcoal techniques.', price: 85.00, category: 'Art', status: 'available' },
      { sme_id: smes[0].id, name: 'Sculpture Workshop', description: 'Hands-on sculpting experience with clay and mixed media. Create your own masterpiece.', price: 120.00, category: 'Art', status: 'available' },
      { sme_id: smes[1].id, name: 'Music Lessons', description: 'One-on-one and group music lessons covering guitar, piano, and vocals.', price: 150.00, category: 'Music', status: 'available' },
      { sme_id: smes[1].id, name: 'Community Choir', description: 'Join our vibrant community choir. No experience needed—just a love for singing!', price: 45.00, category: 'Music', status: 'available' },
      { sme_id: smes[2].id, name: 'Handcrafted Ceramics', description: 'Beautiful hand-thrown pottery and ceramic art pieces. Custom orders welcome.', price: 250.00, category: 'Crafts', status: 'available' },
      { sme_id: smes[2].id, name: 'Pottery Taster Session', description: 'Try your hand at the pottery wheel in a fun 2-hour taster session.', price: 55.00, category: 'Crafts', status: 'available' },
      { sme_id: smes[3].id, name: 'Yoga & Mindfulness', description: 'Holistic yoga sessions combining physical postures with meditation and breathwork.', price: 60.00, category: 'Health & Wellness', status: 'available' },
      { sme_id: smes[3].id, name: 'Nutrition Workshop', description: 'Learn about balanced nutrition, meal planning, and healthy cooking techniques.', price: 95.00, category: 'Health & Wellness', status: 'available' },
      { sme_id: smes[4].id, name: 'Street Dance Class', description: 'High-energy street dance classes covering hip-hop, breaking, and locking styles.', price: 40.00, category: 'Dance', status: 'available' },
      { sme_id: smes[4].id, name: 'Cultural Dance Fusion', description: 'Explore world dance traditions—Afrobeats, Bollywood, Salsa, and more.', price: 65.00, category: 'Dance', status: 'available' },
    ]);
    console.log('✓ Products seeded');

    // --- Residents ---
    const residents = await Resident.bulkCreate([
      { name: 'Alice Johnson', area_id: areas[0].id, age_group: '18-25', gender: 'Female', interests: 'Art, Music' },
      { name: 'Ben Carter', area_id: areas[1].id, age_group: '26-35', gender: 'Male', interests: 'Dance, Fitness' },
      { name: 'Chloe Williams', area_id: areas[2].id, age_group: '36-45', gender: 'Female', interests: 'Crafts, Wellness' },
      { name: 'David Osei', area_id: areas[3].id, age_group: '18-25', gender: 'Male', interests: 'Music, Dance' },
      { name: 'Emma Taylor', area_id: areas[4].id, age_group: '46-60', gender: 'Female', interests: 'Art, Crafts' },
      { name: 'Farid Khan', area_id: areas[0].id, age_group: '26-35', gender: 'Male', interests: 'Wellness, Music' },
    ]);
    console.log('✓ Residents seeded');

    // --- Votes ---
    await Vote.bulkCreate([
      { resident_id: residents[0].id, product_id: products[0].id, value: 'Yes' },
      { resident_id: residents[0].id, product_id: products[2].id, value: 'Yes' },
      { resident_id: residents[0].id, product_id: products[4].id, value: 'No' },
      { resident_id: residents[1].id, product_id: products[8].id, value: 'Yes' },
      { resident_id: residents[1].id, product_id: products[9].id, value: 'Yes' },
      { resident_id: residents[1].id, product_id: products[6].id, value: 'Yes' },
      { resident_id: residents[2].id, product_id: products[4].id, value: 'Yes' },
      { resident_id: residents[2].id, product_id: products[5].id, value: 'Yes' },
      { resident_id: residents[2].id, product_id: products[6].id, value: 'Yes' },
      { resident_id: residents[3].id, product_id: products[2].id, value: 'Yes' },
      { resident_id: residents[3].id, product_id: products[8].id, value: 'Yes' },
      { resident_id: residents[3].id, product_id: products[9].id, value: 'No' },
      { resident_id: residents[4].id, product_id: products[0].id, value: 'Yes' },
      { resident_id: residents[4].id, product_id: products[1].id, value: 'Yes' },
      { resident_id: residents[4].id, product_id: products[4].id, value: 'Yes' },
      { resident_id: residents[5].id, product_id: products[6].id, value: 'Yes' },
      { resident_id: residents[5].id, product_id: products[7].id, value: 'Yes' },
      { resident_id: residents[5].id, product_id: products[2].id, value: 'No' },
    ]);
    console.log('✓ Votes seeded');

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
