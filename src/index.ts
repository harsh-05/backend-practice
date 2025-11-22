import express from 'express'
// import { createClient } from 'redis';

import { setData, getData } from './redisCacheService.js';
const app = express();

// const redisClient = createClient();
// redisClient.on("error", err => console.log("Connection Failed with redis!!"));
// await redisClient.connect();

const products = [
    {
        "product_id": "PRD001",
        "name": "Elegance Smartwatch X",
        "category": "Electronics",
        "price": 199.99,
        "stock_quantity": 75,
        "description": "A premium smartwatch with heart rate monitoring and 14-day battery life. Features a sleek aluminum body and AMOLED display.",
        "manufacturer": "TechNova Corp",
        "weight_kg": 0.05,
        "release_date": "2024-03-15"
    },
    {
        "product_id": "PRD002",
        "name": "Organic Whole Bean Coffee",
        "category": "Groceries",
        "price": 12.50,
        "stock_quantity": 500,
        "description": "Medium roast, ethically sourced Arabica beans from Ethiopia. 1kg bag.",
        "manufacturer": "Morning Brew Co.",
        "weight_kg": 1.0,
        "release_date": "2023-11-01"
    },
    {
        "product_id": "PRD003",
        "name": "Pro-Grade Blender 3000",
        "category": "Home Appliances",
        "price": 89.99,
        "stock_quantity": 30,
        "description": "1500W powerful motor for smoothies, soups, and crushing ice. Dishwasher-safe pitcher.",
        "manufacturer": "KitchenMax",
        "weight_kg": 3.5,
        "release_date": "2024-01-20"
    },
    {
        "product_id": "PRD004",
        "name": "Kids' Building Blocks Set",
        "category": "Toys",
        "price": 25.00,
        "stock_quantity": 120,
        "description": "100-piece colorful, non-toxic plastic building blocks for ages 3 and up.",
        "manufacturer": "PlayTime Toys",
        "weight_kg": 0.8,
        "release_date": "2023-09-10"
    },
    {
        "product_id": "PRD005",
        "name": "Adventure Backpack 50L",
        "category": "Sports & Outdoors",
        "price": 65.99,
        "stock_quantity": 45,
        "description": "Water-resistant 50-liter backpack with adjustable straps and multiple compartments, ideal for hiking.",
        "manufacturer": "TrailBlaze Gear",
        "weight_kg": 1.2,
        "release_date": "2024-04-01"
    },
    {
        "product_id": "PRD006",
        "name": "Ultra Slim 4K LED Monitor",
        "category": "Electronics",
        "price": 349.00,
        "stock_quantity": 55,
        "description": "27-inch 4K UHD monitor with HDR support and minimal bezels. Excellent for professional graphic work.",
        "manufacturer": "ViewTech Displays",
        "weight_kg": 4.5,
        "release_date": "2024-02-28"
    },
    {
        "product_id": "PRD007",
        "name": "Luxury Silk Pillowcase",
        "category": "Home Goods",
        "price": 29.95,
        "stock_quantity": 200,
        "description": "100% pure mulberry silk pillowcase, standard size, gentle on hair and skin.",
        "manufacturer": "DreamWeave Textiles",
        "weight_kg": 0.15,
        "release_date": "2023-12-12"
    },
    {
        "product_id": "PRD008",
        "name": "Wireless Noise-Cancelling Headphones",
        "category": "Electronics",
        "price": 149.50,
        "stock_quantity": 90,
        "description": "Over-ear headphones with industry-leading noise cancellation and 30 hours of playback.",
        "manufacturer": "AudioSphere",
        "weight_kg": 0.3,
        "release_date": "2024-01-05"
    },
    {
        "product_id": "PRD009",
        "name": "Yoga Mat Premium Non-Slip",
        "category": "Sports & Outdoors",
        "price": 35.75,
        "stock_quantity": 150,
        "description": "Thick, comfortable, and eco-friendly TPE material yoga mat. Includes carrying strap.",
        "manufacturer": "ZenFlow Fitness",
        "weight_kg": 1.5,
        "release_date": "2023-10-20"
    },
    {
        "product_id": "PRD010",
        "name": "Classic Science Fiction Novel",
        "category": "Books",
        "price": 9.99,
        "stock_quantity": 300,
        "description": "A timeless classic of speculative fiction, paperback edition.",
        "manufacturer": "Literary Press",
        "weight_kg": 0.4,
        "release_date": "2023-05-01"
    },
    {
        "product_id": "PRD011",
        "name": "Ergonomic Office Chair Pro",
        "category": "Furniture",
        "price": 250.00,
        "stock_quantity": 40,
        "description": "Full-mesh back and adjustable lumbar support for all-day comfort.",
        "manufacturer": "ComfortSeat Designs",
        "weight_kg": 20.0,
        "release_date": "2024-03-01"
    },
    {
        "product_id": "PRD012",
        "name": "Dark Chocolate Sea Salt Bar",
        "category": "Groceries",
        "price": 4.95,
        "stock_quantity": 600,
        "description": "70% cocoa dark chocolate with flakes of sea salt. 100g bar.",
        "manufacturer": "Gourmet Sweets Inc.",
        "weight_kg": 0.1,
        "release_date": "2024-02-14"
    },
    {
        "product_id": "PRD013",
        "name": "Portable Power Bank 20000mAh",
        "category": "Electronics",
        "price": 45.99,
        "stock_quantity": 180,
        "description": "High-capacity power bank with two USB-A ports and fast-charging capability.",
        "manufacturer": "MobileCharge Solutions",
        "weight_kg": 0.45,
        "release_date": "2023-11-25"
    },
    {
        "product_id": "PRD014",
        "name": "Set of 5 Stainless Steel Pots",
        "category": "Kitchenware",
        "price": 119.99,
        "stock_quantity": 60,
        "description": "Durable and induction-compatible set of 5 pots and pans.",
        "manufacturer": "Chef's Delight",
        "weight_kg": 5.5,
        "release_date": "2024-01-10"
    },
    {
        "product_id": "PRD015",
        "name": "Dog Chew Toy - Durable Rubber",
        "category": "Pet Supplies",
        "price": 8.75,
        "stock_quantity": 250,
        "description": "Non-toxic, extremely durable rubber toy for aggressive chewers.",
        "manufacturer": "Happy Paws Co.",
        "weight_kg": 0.2,
        "release_date": "2023-10-01"
    },
    {
        "product_id": "PRD016",
        "name": "LED Desk Lamp with Wireless Charging",
        "category": "Electronics",
        "price": 39.99,
        "stock_quantity": 110,
        "description": "Adjustable brightness desk lamp with a built-in Qi wireless charging pad.",
        "manufacturer": "BrightFuture Tech",
        "weight_kg": 1.0,
        "release_date": "2024-04-10"
    },
    {
        "product_id": "PRD017",
        "name": "Men's Classic Cotton T-Shirt",
        "category": "Apparel",
        "price": 19.99,
        "stock_quantity": 400,
        "description": "100% combed cotton, crew neck t-shirt in forest green. Available in sizes S-XXL.",
        "manufacturer": "StyleEssentials",
        "weight_kg": 0.25,
        "release_date": "2023-08-15"
    },
    {
        "product_id": "PRD018",
        "name": "Inflatable Paddle Board Kit",
        "category": "Sports & Outdoors",
        "price": 299.00,
        "stock_quantity": 25,
        "description": "Complete stand-up paddle board kit, including pump, paddle, and carry bag.",
        "manufacturer": "WaterSport Gear",
        "weight_kg": 10.0,
        "release_date": "2024-03-20"
    },
    {
        "product_id": "PRD019",
        "name": "Indoor Herb Garden Starter Kit",
        "category": "Gardening",
        "price": 18.50,
        "stock_quantity": 170,
        "description": "Everything needed to grow basil, mint, and oregano indoors. Includes seeds and soil pods.",
        "manufacturer": "GreenThumb Kits",
        "weight_kg": 0.7,
        "release_date": "2024-01-01"
    },
    {
        "product_id": "PRD020",
        "name": "HD Webcam with Privacy Shutter",
        "category": "Electronics",
        "price": 55.99,
        "stock_quantity": 95,
        "description": "1080p resolution webcam with built-in microphone and physical privacy cover.",
        "manufacturer": "Communicate Pro",
        "weight_kg": 0.1,
        "release_date": "2023-12-01"
    },
    {
        "product_id": "PRD021",
        "name": "Gourmet Olive Oil - Extra Virgin",
        "category": "Groceries",
        "price": 17.99,
        "stock_quantity": 350,
        "description": "Cold-pressed extra virgin olive oil from Italy. 750ml bottle.",
        "manufacturer": "Mediterranean Harvest",
        "weight_kg": 1.2,
        "release_date": "2023-10-15"
    },
    {
        "product_id": "PRD022",
        "name": "Children's Picture Book - Animals",
        "category": "Books",
        "price": 6.50,
        "stock_quantity": 280,
        "description": "Hardcover picture book with vibrant illustrations of jungle animals.",
        "manufacturer": "Kid's Corner Books",
        "weight_kg": 0.3,
        "release_date": "2024-02-01"
    },
    {
        "product_id": "PRD023",
        "name": "Smart Home Hub 2.0",
        "category": "Electronics",
        "price": 79.00,
        "stock_quantity": 65,
        "description": "Central hub for connecting and controlling all your smart home devices via Wi-Fi and Zigbee.",
        "manufacturer": "Aura Automation",
        "weight_kg": 0.2,
        "release_date": "2024-04-15"
    },
    {
        "product_id": "PRD024",
        "name": "Resistance Band Set (5 Levels)",
        "category": "Sports & Outdoors",
        "price": 14.99,
        "stock_quantity": 220,
        "description": "Set of 5 loop resistance bands with varying tension levels for fitness training.",
        "manufacturer": "FitFlex Gear",
        "weight_kg": 0.35,
        "release_date": "2023-09-01"
    },
    {
        "product_id": "PRD025",
        "name": "Professional Hair Dryer 1875W",
        "category": "Beauty & Personal Care",
        "price": 49.99,
        "stock_quantity": 80,
        "description": "High-power hair dryer with ceramic technology and multiple heat settings.",
        "manufacturer": "GlamStyle Tools",
        "weight_kg": 0.6,
        "release_date": "2024-01-25"
    },
    {
        "product_id": "PRD026",
        "name": "Bamboo Cutting Board XL",
        "category": "Kitchenware",
        "price": 22.00,
        "stock_quantity": 130,
        "description": "Extra-large, durable, and eco-friendly bamboo cutting board with juice groove.",
        "manufacturer": "EcoPrep",
        "weight_kg": 1.8,
        "release_date": "2023-11-10"
    },
    {
        "product_id": "PRD027",
        "name": "High-Performance Gaming Mouse",
        "category": "Electronics",
        "price": 69.99,
        "stock_quantity": 140,
        "description": "Wired gaming mouse with adjustable DPI up to 16000 and customizable RGB lighting.",
        "manufacturer": "GameForce Peripherals",
        "weight_kg": 0.12,
        "release_date": "2024-02-18"
    },
    {
        "product_id": "PRD028",
        "name": "Scented Candle - Lavender Dream",
        "category": "Home Goods",
        "price": 15.99,
        "stock_quantity": 320,
        "description": "Natural soy wax candle with essential oils for a calming lavender scent. 50-hour burn time.",
        "manufacturer": "Aroma Bliss",
        "weight_kg": 0.5,
        "release_date": "2023-10-05"
    },
    {
        "product_id": "PRD029",
        "name": "Electric Toothbrush Sonic Pro",
        "category": "Beauty & Personal Care",
        "price": 59.90,
        "stock_quantity": 90,
        "description": "Rechargeable sonic toothbrush with five cleaning modes and a pressure sensor.",
        "manufacturer": "CleanSmile Health",
        "weight_kg": 0.25,
        "release_date": "2024-03-05"
    },
    {
        "product_id": "PRD030",
        "name": "Set of 4 Throw Pillow Covers",
        "category": "Home Goods",
        "price": 29.50,
        "stock_quantity": 160,
        "description": "Geometric pattern throw pillow covers (18x18 inches). Machine washable.",
        "manufacturer": "Home Accent Decor",
        "weight_kg": 0.4,
        "release_date": "2023-11-20"
    },
    {
        "product_id": "PRD031",
        "name": "Digital Camera - Mirrorless 4K",
        "category": "Electronics",
        "price": 899.00,
        "stock_quantity": 30,
        "description": "Professional-grade mirrorless camera capable of shooting 4K video and 24MP stills.",
        "manufacturer": "PhotoCraft Imaging",
        "weight_kg": 0.7,
        "release_date": "2024-04-25"
    },
    {
        "product_id": "PRD032",
        "name": "Gluten-Free Pasta - Penne",
        "category": "Groceries",
        "price": 3.75,
        "stock_quantity": 700,
        "description": "Made from brown rice and corn flour. 500g package.",
        "manufacturer": "HealthFoods Direct",
        "weight_kg": 0.5,
        "release_date": "2023-09-15"
    },
    {
        "product_id": "PRD033",
        "name": "Outdoor Camping Tent - 4 Person",
        "category": "Sports & Outdoors",
        "price": 129.99,
        "stock_quantity": 50,
        "description": "Easy-setup dome tent for four people. Water-resistant and includes rainfly.",
        "manufacturer": "Summit Adventures",
        "weight_kg": 4.0,
        "release_date": "2024-03-10"
    },
    {
        "product_id": "PRD034",
        "name": "Acrylic Paint Set - 24 Colors",
        "category": "Arts & Crafts",
        "price": 19.95,
        "stock_quantity": 180,
        "description": "Set of 24 vibrant, non-toxic acrylic paint tubes for artists.",
        "manufacturer": "Creative Palette",
        "weight_kg": 0.85,
        "release_date": "2023-10-25"
    },
    {
        "product_id": "PRD035",
        "name": "Robot Vacuum Cleaner with Mopping",
        "category": "Home Appliances",
        "price": 289.00,
        "stock_quantity": 35,
        "description": "Automated vacuum and mop combination with intelligent room mapping and app control.",
        "manufacturer": "CleanBotics",
        "weight_kg": 3.0,
        "release_date": "2024-02-05"
    },
    {
        "product_id": "PRD036",
        "name": "Unisex Hooded Sweatshirt",
        "category": "Apparel",
        "price": 45.00,
        "stock_quantity": 300,
        "description": "Heavyweight cotton-blend hoodie with front pocket and drawstring hood.",
        "manufacturer": "CozyThreads",
        "weight_kg": 0.7,
        "release_date": "2023-11-05"
    },
    {
        "product_id": "PRD037",
        "name": "Portable Bluetooth Speaker Mini",
        "category": "Electronics",
        "price": 29.99,
        "stock_quantity": 250,
        "description": "Compact, waterproof Bluetooth speaker with 10 hours of playtime.",
        "manufacturer": "SoundGo",
        "weight_kg": 0.3,
        "release_date": "2024-01-15"
    },
    {
        "product_id": "PRD038",
        "name": "All-Purpose Microfiber Cleaning Cloths (10 Pack)",
        "category": "Cleaning Supplies",
        "price": 11.99,
        "stock_quantity": 400,
        "description": "Highly absorbent and reusable microfiber cloths for streak-free cleaning.",
        "manufacturer": "Sparkle Home",
        "weight_kg": 0.2,
        "release_date": "2023-08-01"
    },
    {
        "product_id": "PRD039",
        "name": "Infant Car Seat - Convertible",
        "category": "Baby Products",
        "price": 199.00,
        "stock_quantity": 55,
        "description": "Converts from rear-facing to forward-facing. Meets all safety standards.",
        "manufacturer": "SafeRide Baby",
        "weight_kg": 12.0,
        "release_date": "2024-03-25"
    },
    {
        "product_id": "PRD040",
        "name": "Mechanical Keyboard - Blue Switches",
        "category": "Electronics",
        "price": 89.99,
        "stock_quantity": 70,
        "description": "Full-size mechanical keyboard with clicky blue switches and customizable backlighting.",
        "manufacturer": "TypeFast Gear",
        "weight_kg": 1.1,
        "release_date": "2023-12-20"
    },
    {
        "product_id": "PRD041",
        "name": "Professional Chef's Knife 8-inch",
        "category": "Kitchenware",
        "price": 39.99,
        "stock_quantity": 150,
        "description": "High-carbon stainless steel 8-inch chef's knife with ergonomic handle.",
        "manufacturer": "BladeMaster Tools",
        "weight_kg": 0.3,
        "release_date": "2024-01-08"
    },
    {
        "product_id": "PRD042",
        "name": "Moisturizing Face Cream with SPF 30",
        "category": "Beauty & Personal Care",
        "price": 24.50,
        "stock_quantity": 200,
        "description": "Daily non-greasy face cream providing hydration and broad-spectrum UV protection.",
        "manufacturer": "SkinHealth Labs",
        "weight_kg": 0.15,
        "release_date": "2023-10-10"
    },
    {
        "product_id": "PRD043",
        "name": "Fiction E-Book: The Crystal Tower",
        "category": "Books",
        "price": 5.99,
        "stock_quantity": 9999,
        "description": "A thrilling fantasy adventure available for immediate digital download.",
        "manufacturer": "Digital Reads Publishing",
        "weight_kg": 0.0,
        "release_date": "2024-04-05"
    },
    {
        "product_id": "PRD044",
        "name": "Adjustable Dumbbell Set (5-50 lbs)",
        "category": "Sports & Outdoors",
        "price": 179.99,
        "stock_quantity": 40,
        "description": "Single dumbbell that adjusts from 5 to 50 lbs with a dial mechanism.",
        "manufacturer": "IronGrip Fitness",
        "weight_kg": 23.0,
        "release_date": "2024-01-30"
    },
    {
        "product_id": "PRD045",
        "name": "Wall Art Canvas - Abstract Sunset",
        "category": "Home Goods",
        "price": 49.99,
        "stock_quantity": 75,
        "description": "Large, gallery-wrapped canvas print featuring a colorful abstract sunset design.",
        "manufacturer": "Artistic Home Decor",
        "weight_kg": 2.5,
        "release_date": "2023-12-15"
    },
    {
        "product_id": "PRD046",
        "name": "Replacement Air Filter (HEPA)",
        "category": "Home Appliances",
        "price": 28.00,
        "stock_quantity": 100,
        "description": "Genuine HEPA filter replacement for standard air purification systems. Captures 99.97% of airborne particles.",
        "manufacturer": "PureBreathe Systems",
        "weight_kg": 0.4,
        "release_date": "2023-09-20"
    },
    {
        "product_id": "PRD047",
        "name": "Women's Running Leggings",
        "category": "Apparel",
        "price": 34.95,
        "stock_quantity": 280,
        "description": "High-waisted, moisture-wicking leggings with side pockets, ideal for running and yoga.",
        "manufacturer": "ActiveFit Wear",
        "weight_kg": 0.3,
        "release_date": "2024-02-10"
    },
    {
        "product_id": "PRD048",
        "name": "Pet Grooming Clipper Kit",
        "category": "Pet Supplies",
        "price": 42.99,
        "stock_quantity": 60,
        "description": "Low-noise, rechargeable grooming clippers with multiple guide combs for dogs and cats.",
        "manufacturer": "PetCare Tools",
        "weight_kg": 0.55,
        "release_date": "2024-01-02"
    },
    {
        "product_id": "PRD049",
        "name": "Advanced Soldering Iron Station",
        "category": "Electronics",
        "price": 75.00,
        "stock_quantity": 45,
        "description": "Digital temperature control soldering station with various tips and cleaning supplies.",
        "manufacturer": "ElectroRepair",
        "weight_kg": 1.5,
        "release_date": "2024-03-30"
    },
    {
        "product_id": "PRD050",
        "name": "Gourmet Hot Sauce Sampler Pack",
        "category": "Groceries",
        "price": 25.00,
        "stock_quantity": 130,
        "description": "Set of 5 unique and artisan hot sauces ranging from mild to extra hot.",
        "manufacturer": "Fire & Flavor Foods",
        "weight_kg": 0.8,
        "release_date": "2023-11-18"
    }
]

app.get('/', async (req, res) => {
    
    // const cacheddata = await redisClient.get("products");
    // if (cacheddata !== null && cacheddata) {
    //     const data = JSON.parse(cacheddata);
    //     res.json(data);
    //     return;
    // }

    const cacheddata = await getData("products");
    if (cacheddata) {
        res.json(cacheddata);
        return;
    }

    
    const setdata = await setData("products", JSON.stringify(products), 60)
    await delay(10000); 
    res.json({products, SETRedis: setdata});
})


function delay(sec: number) {
    return new Promise(resolve => setTimeout(resolve, sec))
}

app.listen(3000);

