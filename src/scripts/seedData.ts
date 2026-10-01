import mongoose from "mongoose";
import bcrypt from "bcrypt";
import config from "../config";
import { User } from "../app/modules/user/user.model";
import { CategoryModel } from "../app/modules/category/category.model";
import { Service } from "../app/modules/service/service.model";
import { USER_ROLES, USER_STATUS, BUSINESS_STATUS } from "../enum/user";

const defaultBusinessHours = {
    monday: { from: "08:00", to: "18:00" },
    tuesday: { from: "08:00", to: "18:00" },
    wednesday: { from: "08:00", to: "18:00" },
    thursday: { from: "08:00", to: "18:00" },
    friday: { from: "08:00", to: "18:00" },
    saturday: { from: "09:00", to: "17:00" },
    sunday: { from: "09:00", to: "15:00" },
};

const seedData = async () => {
    try {
        console.log("Connecting to database...", config.database_url);
        await mongoose.connect(config.database_url as string);
        console.log("Connected successfully!");

        // 1. Create Categories
        console.log("Creating categories...");
        const categoriesData = [
            {
                name: "Home Cleaning",
                image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800",
                isActive: true,
            },
            {
                name: "Plumbing Services",
                image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=800",
                isActive: true,
            },
            {
                name: "Electrical Services",
                image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800",
                isActive: true,
            },
            {
                name: "Auto Repair & Maintenance",
                image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=800",
                isActive: true,
            },
            {
                name: "Beauty & Personal Care",
                image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800",
                isActive: true,
            },
            {
                name: "Lawn & Gardening Care",
                image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19655?q=80&w=800",
                isActive: true,
            },
        ];

        const createdCategories: Record<string, any> = {};
        for (const cat of categoriesData) {
            const existingCat = await CategoryModel.findOne({ name: cat.name });
            if (existingCat) {
                createdCategories[cat.name] = existingCat;
            } else {
                const newCat = await CategoryModel.create(cat);
                createdCategories[cat.name] = newCat;
            }
        }
        console.log(`Categories ready: ${Object.keys(createdCategories).length}`);

        // 2. Create Providers
        console.log("Creating provider accounts...");
        const rawPassword = "Provider@123456";
        const hashedPassword = await bcrypt.hash(rawPassword, Number(config.bcrypt_salt_rounds || 12));

        const providersData = [
            {
                email: "apex.cleaning@ayashop.com",
                password: hashedPassword,
                fullName: "David Miller",
                role: USER_ROLES.BUSINESS,
                status: USER_STATUS.ACTIVE,
                verified: true,
                phone: "+12025550143",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
                authentication: {
                    restrictionLeftAt: null,
                    resetPassword: false,
                    wrongLoginAttempts: 0,
                    oneTimeCode: "",
                    latestRequestAt: new Date(),
                },
                business: {
                    businessName: "Apex Home Solutions",
                    category: createdCategories["Home Cleaning"]._id,
                    description: "Top-rated professional residential and commercial cleaning provider.",
                    yearsInBusiness: 8,
                    employeesCount: 25,
                    address: "123 Clean St",
                    city: "New York",
                    state: "NY",
                    zipCode: "10001",
                    website: "https://apexcleaning.example.com",
                    logo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
                    businessHours: defaultBusinessHours,
                    businessStatus: BUSINESS_STATUS.APPROVED,
                    stripeOnboardingCompleted: true,
                },
            },
            {
                email: "profix.tech@ayashop.com",
                password: hashedPassword,
                fullName: "Sarah Jenkins",
                role: USER_ROLES.BUSINESS,
                status: USER_STATUS.ACTIVE,
                verified: true,
                phone: "+12025550187",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
                authentication: {
                    restrictionLeftAt: null,
                    resetPassword: false,
                    wrongLoginAttempts: 0,
                    oneTimeCode: "",
                    latestRequestAt: new Date(),
                },
                business: {
                    businessName: "ProFix Plumbing & Electrical Services",
                    category: createdCategories["Plumbing Services"]._id,
                    description: "Licensed master plumbers and certified electricians available 24/7.",
                    yearsInBusiness: 12,
                    employeesCount: 40,
                    address: "456 Repair Ave",
                    city: "Los Angeles",
                    state: "CA",
                    zipCode: "90001",
                    website: "https://profixtech.example.com",
                    logo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
                    businessHours: defaultBusinessHours,
                    businessStatus: BUSINESS_STATUS.APPROVED,
                    stripeOnboardingCompleted: true,
                },
            },
            {
                email: "glow.beauty@ayashop.com",
                password: hashedPassword,
                fullName: "Elena Rostova",
                role: USER_ROLES.BUSINESS,
                status: USER_STATUS.ACTIVE,
                verified: true,
                phone: "+12025550199",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
                authentication: {
                    restrictionLeftAt: null,
                    resetPassword: false,
                    wrongLoginAttempts: 0,
                    oneTimeCode: "",
                    latestRequestAt: new Date(),
                },
                business: {
                    businessName: "Glow Beauty & Spa Express",
                    category: createdCategories["Beauty & Personal Care"]._id,
                    description: "Luxury salon, skincare treatment, massage, and grooming services.",
                    yearsInBusiness: 6,
                    employeesCount: 15,
                    address: "789 Ocean Drive",
                    city: "Miami",
                    state: "FL",
                    zipCode: "33101",
                    website: "https://glowbeauty.example.com",
                    logo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
                    businessHours: defaultBusinessHours,
                    businessStatus: BUSINESS_STATUS.APPROVED,
                    stripeOnboardingCompleted: true,
                },
            },
            {
                email: "greenthumb.auto@ayashop.com",
                password: hashedPassword,
                fullName: "Marcus Johnson",
                role: USER_ROLES.BUSINESS,
                status: USER_STATUS.ACTIVE,
                verified: true,
                phone: "+12025550122",
                image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
                authentication: {
                    restrictionLeftAt: null,
                    resetPassword: false,
                    wrongLoginAttempts: 0,
                    oneTimeCode: "",
                    latestRequestAt: new Date(),
                },
                business: {
                    businessName: "GreenThumb Lawn & Auto Experts",
                    category: createdCategories["Lawn & Gardening Care"]._id,
                    description: "Professional landscaping, lawn care, and certified auto maintenance services.",
                    yearsInBusiness: 10,
                    employeesCount: 30,
                    address: "321 Green Blvd",
                    city: "Chicago",
                    state: "IL",
                    zipCode: "60601",
                    website: "https://greenthumbauto.example.com",
                    logo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
                    businessHours: defaultBusinessHours,
                    businessStatus: BUSINESS_STATUS.APPROVED,
                    stripeOnboardingCompleted: true,
                },
            },
        ];

        const createdProviders: Record<string, any> = {};
        for (const prov of providersData) {
            const existingProv = await User.findOne({ email: prov.email });
            if (existingProv) {
                createdProviders[prov.email] = existingProv;
            } else {
                const newProv = await User.create(prov);
                createdProviders[prov.email] = newProv;
            }
        }
        console.log(`Providers ready: ${Object.keys(createdProviders).length}`);

        // Helper shortcut IDs
        const catCleaning = createdCategories["Home Cleaning"]._id;
        const catPlumbing = createdCategories["Plumbing Services"]._id;
        const catElectrical = createdCategories["Electrical Services"]._id;
        const catAuto = createdCategories["Auto Repair & Maintenance"]._id;
        const catBeauty = createdCategories["Beauty & Personal Care"]._id;
        const catLawn = createdCategories["Lawn & Gardening Care"]._id;

        const provApex = createdProviders["apex.cleaning@ayashop.com"]._id;
        const provProFix = createdProviders["profix.tech@ayashop.com"]._id;
        const provGlow = createdProviders["glow.beauty@ayashop.com"]._id;
        const provGreen = createdProviders["greenthumb.auto@ayashop.com"]._id;

        // 3. Create Services (20 Services)
        console.log("Creating 20 Services...");
        const servicesData = [
            // Home Cleaning
            {
                name: "Deep House Cleaning Service",
                category: catCleaning,
                provider: provApex,
                description: "Thorough deep cleaning of rooms, kitchen, appliances, bathrooms, and high-touch surface disinfection.",
                price: 150,
                duration: "3 hours",
                maxBookingsPerDay: 5,
                photos: [
                    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800",
                    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800"
                ],
                features: ["Kitchen & Appliance Cleaning", "Bathroom Sanitization", "Dusting & Vacuuming", "Eco-friendly products"],
                clientRequirements: "Water and electricity access required.",
                cancellationPolicy: "Free cancellation up to 24 hours before schedule.",
                bookingCount: 14,
                rating: { total: 49, averageRating: 4.9 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Standard Apartment Cleaning",
                category: catCleaning,
                provider: provApex,
                description: "Regular house cleaning service tailored for 1-2 bedroom apartments. Includes sweeping, mopping, and dusting.",
                price: 90,
                duration: "2 hours",
                maxBookingsPerDay: 8,
                photos: [
                    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800",
                    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800"
                ],
                features: ["Floor Mopping", "Dusting Furniture", "Trash Removal", "Bed Making"],
                clientRequirements: "Please clear personal items before arrival.",
                cancellationPolicy: "Cancel up to 12 hours prior to service.",
                bookingCount: 22,
                rating: { total: 88, averageRating: 4.7 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Move-in / Move-out Detailed Cleaning",
                category: catCleaning,
                provider: provApex,
                description: "Complete empty property deep cleaning to get full security deposit back or move into a sanitized fresh home.",
                price: 220,
                duration: "4 hours",
                maxBookingsPerDay: 3,
                photos: [
                    "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?q=80&w=800",
                    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800"
                ],
                features: ["Inside Cabinets & Drawers", "Oven & Fridge Deep Clean", "Baseboards & Window Sills", "Wall Spot Treatment"],
                clientRequirements: "Property must be empty of furniture.",
                cancellationPolicy: "24-hour notice required for cancellation.",
                bookingCount: 9,
                rating: { total: 35, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Sofa & Carpet Upholstery Steam Clean",
                category: catCleaning,
                provider: provApex,
                description: "High-pressure hot steam extraction for fabric sofas, armchairs, and area carpets to remove deep stains and dust mites.",
                price: 120,
                duration: "2 hours",
                maxBookingsPerDay: 6,
                photos: [
                    "https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=800"
                ],
                features: ["Stain Removal", "Deodorization", "Fabric Protection", "Fast Drying Tech"],
                clientRequirements: "Clear access around furniture.",
                cancellationPolicy: "Free cancellation within 24 hours.",
                bookingCount: 17,
                rating: { total: 60, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            },

            // Plumbing Services
            {
                name: "Emergency Pipe Leak Repair",
                category: catPlumbing,
                provider: provProFix,
                description: "Immediate response for bursting pipes, leaking joints, clogged main valves, or copper line repairs.",
                price: 110,
                duration: "1 hour",
                maxBookingsPerDay: 10,
                photos: [
                    "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=800"
                ],
                features: ["Pipe Patching & Replacement", "Leak Detection", "Pressure Testing", "Water Shut-off Assistance"],
                clientRequirements: "Locate main water shut-off valve if possible.",
                cancellationPolicy: "Immediate dispatch, cancellation allowed before technician arrives.",
                bookingCount: 31,
                rating: { total: 120, averageRating: 4.9 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Drain Unclogging & Hydro Jetting",
                category: catPlumbing,
                provider: provProFix,
                description: "Heavy-duty electric snake and hydro-jetting to clear stubborn kitchen sink, shower, or sewer main line clogs.",
                price: 140,
                duration: "1.5 hours",
                maxBookingsPerDay: 6,
                photos: [
                    "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=800"
                ],
                features: ["CCTV Pipe Inspection", "Hydro Jet Cleaning", "Root Removal", "Flow Rate Optimization"],
                clientRequirements: "Access to clogged drain area.",
                cancellationPolicy: "Free cancellation up to 4 hours in advance.",
                bookingCount: 20,
                rating: { total: 72, averageRating: 4.7 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Water Heater Installation & Repair",
                category: catPlumbing,
                provider: provProFix,
                description: "Diagnosis, heating element replacement, tank flushing, or new tankless water heater installation.",
                price: 250,
                duration: "3 hours",
                maxBookingsPerDay: 4,
                photos: [
                    "https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=800"
                ],
                features: ["Thermostat Replacement", "Sediment Flush", "Safety Valve Check", "Electric & Gas Models"],
                clientRequirements: "Provide model and brand details if requesting repair.",
                cancellationPolicy: "24-hour cancellation policy.",
                bookingCount: 8,
                rating: { total: 30, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Bathroom Faucet & Sink Fitting",
                category: catPlumbing,
                provider: provProFix,
                description: "Professional installation or replacement of bathroom faucets, sinks, shower heads, and pop-up drains.",
                price: 95,
                duration: "1 hour",
                maxBookingsPerDay: 8,
                photos: [
                    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800"
                ],
                features: ["Sealer Application", "Supply Line Hookup", "Leak Verification", "Old Hardware Removal"],
                clientRequirements: "New faucet hardware provided by client or requested in advance.",
                cancellationPolicy: "Free cancellation up to 12 hours prior.",
                bookingCount: 15,
                rating: { total: 45, averageRating: 4.6 },
                isActive: true,
                serviceType: "paid"
            },

            // Electrical Services
            {
                name: "Full Home Electrical Safety Inspection",
                category: catElectrical,
                provider: provProFix,
                description: "Comprehensive testing of circuit breaker panels, outlets, grounded wires, switches, and surge protection.",
                price: 130,
                duration: "2 hours",
                maxBookingsPerDay: 5,
                photos: [
                    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800"
                ],
                features: ["Panel Voltage Check", "Short Circuit Analysis", "GFCI Outlet Test", "Code Compliance Report"],
                clientRequirements: "Full access to main breaker panel.",
                cancellationPolicy: "24-hour cancellation notice required.",
                bookingCount: 12,
                rating: { total: 40, averageRating: 4.9 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Ceiling Fan & Light Fixture Installation",
                category: catElectrical,
                provider: provProFix,
                description: "Mounting, wiring, and installing indoor or outdoor ceiling fans, chandeliers, pendant lights, and dimmers.",
                price: 85,
                duration: "1 hour",
                maxBookingsPerDay: 8,
                photos: [
                    "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800"
                ],
                features: ["Junction Box Inspection", "Secure Mounting", "Switch Wiring", "Testing & Balance"],
                clientRequirements: "Light fixture/fan unit provided by client.",
                cancellationPolicy: "Free cancellation up to 12 hours prior.",
                bookingCount: 25,
                rating: { total: 95, averageRating: 4.7 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Circuit Breaker Repair & Upgrade",
                category: catElectrical,
                provider: provProFix,
                description: "Replacing tripping breakers, upgrading panel amperage, or adding dedicated 220V lines for heavy appliances.",
                price: 200,
                duration: "2.5 hours",
                maxBookingsPerDay: 4,
                photos: [
                    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800"
                ],
                features: ["Amperage Upgrade", "New Circuit Addition", "Overload Protection", "Safety Certification"],
                clientRequirements: "Power will be turned off temporarily during service.",
                cancellationPolicy: "24-hour notice required.",
                bookingCount: 7,
                rating: { total: 22, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            },

            // Auto Repair & Maintenance
            {
                name: "Full Synthetic Oil & Filter Change",
                category: catAuto,
                provider: provGreen,
                description: "Engine flush, premium synthetic oil change, OEM filter replacement, and 21-point vehicle safety inspection.",
                price: 75,
                duration: "45 mins",
                maxBookingsPerDay: 10,
                photos: [
                    "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=800"
                ],
                features: ["Up to 5 Qts Synthetic Oil", "New Filter", "Fluid Top-Off", "Tire Pressure Check"],
                clientRequirements: "Provide car year, make, and model.",
                cancellationPolicy: "Free cancellation up to 2 hours prior.",
                bookingCount: 42,
                rating: { total: 150, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Car Brake Pad & Rotor Replacement",
                category: catAuto,
                provider: provGreen,
                description: "Front or rear brake pad replacement, rotor resurfacing/replacement, and brake fluid inspection.",
                price: 160,
                duration: "1.5 hours",
                maxBookingsPerDay: 6,
                photos: [
                    "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800"
                ],
                features: ["Ceramic Brake Pads", "Rotor Inspection/Replacement", "Caliper Lubrication", "Road Test"],
                clientRequirements: "Vehicle must be brought to garage or parked on level surface.",
                cancellationPolicy: "Free cancellation up to 12 hours prior.",
                bookingCount: 18,
                rating: { total: 64, averageRating: 4.7 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Full Auto Detailing & Exterior Wax",
                category: catAuto,
                provider: provGreen,
                description: "Hand wash, clay bar treatment, high-gloss carnauba wax, wheel cleaning, and deep interior vacuuming & wipe down.",
                price: 180,
                duration: "3 hours",
                maxBookingsPerDay: 4,
                photos: [
                    "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=800"
                ],
                features: ["Paint Conditioning", "Leather Treatment", "Wheel & Tire Polish", "Window Crystal Clean"],
                clientRequirements: "Remove all personal belongings from car interior.",
                cancellationPolicy: "24-hour notice required.",
                bookingCount: 29,
                rating: { total: 110, averageRating: 4.9 },
                isActive: true,
                serviceType: "paid"
            },

            // Beauty & Personal Care
            {
                name: "Luxury Facial & Hydration Therapy",
                category: catBeauty,
                provider: provGlow,
                description: "Deep pore cleansing, steam extraction, exfoliating scrub, hyaluronic acid mask, and relaxing face massage.",
                price: 110,
                duration: "1 hour",
                maxBookingsPerDay: 8,
                photos: [
                    "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800"
                ],
                features: ["Skin Type Assessment", "Organic Collagen Serum", "LED Light Therapy", "Head & Shoulder Massage"],
                clientRequirements: "Arrive without heavy makeup.",
                cancellationPolicy: "Free cancellation up to 24 hours prior.",
                bookingCount: 35,
                rating: { total: 125, averageRating: 4.9 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Styling Haircut & Deep Conditioning",
                category: catBeauty,
                provider: provGlow,
                description: "Personalized consultation, precision hair cut, deep keratin conditioning treatment, and professional blow-dry.",
                price: 80,
                duration: "1 hour",
                maxBookingsPerDay: 10,
                photos: [
                    "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800"
                ],
                features: ["Scalp Massage", "Heat Defense Coat", "Custom Cut & Style", "Keratin Nourish Mask"],
                clientRequirements: "None",
                cancellationPolicy: "Free cancellation up to 12 hours prior.",
                bookingCount: 50,
                rating: { total: 140, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Swedish Full Body Relaxation Massage",
                category: catBeauty,
                provider: provGlow,
                description: "Full body therapeutic massage using essential warm oils to relieve muscle tension and restore peace.",
                price: 130,
                duration: "1.5 hours",
                maxBookingsPerDay: 6,
                photos: [
                    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800"
                ],
                features: ["Aromatherapy Oils", "Custom Pressure", "Hot Towel Finish", "Quiet Relaxing Environment"],
                clientRequirements: "Inform massage therapist of any past injuries.",
                cancellationPolicy: "24-hour cancellation required.",
                bookingCount: 28,
                rating: { total: 98, averageRating: 5.0 },
                isActive: true,
                serviceType: "paid"
            },

            // Lawn & Gardening Care
            {
                name: "Complete Lawn Mowing & Edging",
                category: catLawn,
                provider: provGreen,
                description: "Precision lawn mowing, perimeter string trimming, walkway edging, and clippings cleanup.",
                price: 70,
                duration: "1 hour",
                maxBookingsPerDay: 10,
                photos: [
                    "https://images.unsplash.com/photo-1592417817098-8f3d6eb19655?q=80&w=800"
                ],
                features: ["Mulching / Clippings Bagging", "Edging walkways", "Weed Trimming", "Debris Blower Clean"],
                clientRequirements: "Ensure yard gate is unlocked and clear of pets.",
                cancellationPolicy: "Free cancellation up to 6 hours before service.",
                bookingCount: 38,
                rating: { total: 105, averageRating: 4.7 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Garden Design & Shrub Trimming",
                category: catLawn,
                provider: provGreen,
                description: "Pruning ornamental bushes, hedge trimming, flower bed weeding, and mulch application.",
                price: 165,
                duration: "2 hours",
                maxBookingsPerDay: 5,
                photos: [
                    "https://images.unsplash.com/photo-1558904541-efa8c196b27d?q=80&w=800"
                ],
                features: ["Hedge Sculpting", "Weed Control", "Mulch Layering", "Plant Health Inspection"],
                clientRequirements: "Access to water hose outlet.",
                cancellationPolicy: "24-hour cancellation notice required.",
                bookingCount: 16,
                rating: { total: 52, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            },
            {
                name: "Seasonal Yard Cleanup & Leaf Removal",
                category: catLawn,
                provider: provGreen,
                description: "Spring/Fall leaf vacuuming, branch clearing, garden bed preparation, and organic green waste disposal.",
                price: 190,
                duration: "3 hours",
                maxBookingsPerDay: 4,
                photos: [
                    "https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=800"
                ],
                features: ["Heavy Leaf Raking", "Twig & Branch Removal", "Waste Haul Away", "Final Lawn Sweep"],
                clientRequirements: "Clear obstacles from yard area.",
                cancellationPolicy: "Free cancellation up to 24 hours prior.",
                bookingCount: 11,
                rating: { total: 40, averageRating: 4.8 },
                isActive: true,
                serviceType: "paid"
            }
        ];

        let createdCount = 0;
        for (const s of servicesData) {
            const existing = await Service.findOne({ name: s.name });
            if (!existing) {
                await Service.create(s);
                createdCount++;
            }
        }

        console.log(`Successfully seeded ${createdCount} new services! Total 20 services present in DB.`);
        console.log("Seeding complete! Closing DB connection...");
        await mongoose.disconnect();
        console.log("Done.");
        process.exit(0);
    } catch (error) {
        console.error("Error during seeding:", error);
        process.exit(1);
    }
};

seedData();
