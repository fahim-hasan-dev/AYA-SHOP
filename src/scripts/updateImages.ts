import mongoose from "mongoose";
import config from "../config";
import { CategoryModel } from "../app/modules/category/category.model";
import { Service } from "../app/modules/service/service.model";

// High quality curated Unsplash image mappings for categories
const categoryImages: Record<string, string> = {
    "Home Cleaning": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000",
    "Plumbing Services": "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=1000",
    "Electrical Services": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1000",
    "Auto Repair & Maintenance": "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=1000",
    "Beauty & Personal Care": "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000",
    "Lawn & Gardening Care": "https://images.unsplash.com/photo-1592417817098-8f3d6eb19655?q=80&w=1000",
};

// Default images for category fallbacks
const defaultCategoryImages = [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000",
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000",
    "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?q=80&w=1000",
];

// High quality curated photos for services by keyword/name
const servicePhotosPool: Record<string, string[]> = {
    cleaning: [
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000",
        "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1000",
        "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?q=80&w=1000",
    ],
    plumbing: [
        "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?q=80&w=1000",
        "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=1000",
        "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1000",
    ],
    electrical: [
        "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1000",
        "https://images.unsplash.com/photo-1555963966-b7ae5404b6ed?q=80&w=1000",
        "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?q=80&w=1000",
    ],
    auto: [
        "https://images.unsplash.com/photo-1486006920555-c77dce18193b?q=80&w=1000",
        "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1000",
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000",
    ],
    beauty: [
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000",
        "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000",
    ],
    garden: [
        "https://images.unsplash.com/photo-1592417817098-8f3d6eb19655?q=80&w=1000",
        "https://images.unsplash.com/photo-1558904541-efa8c196b27d?q=80&w=1000",
        "https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=1000",
    ],
};

const updateImages = async () => {
    try {
        console.log("Connecting to database...", config.database_url);
        await mongoose.connect(config.database_url as string);
        console.log("Connected successfully!");

        // 1. Update Categories
        const categories = await CategoryModel.find({});
        console.log(`Checking ${categories.length} categories...`);

        let updatedCategoriesCount = 0;
        for (let i = 0; i < categories.length; i++) {
            const cat = categories[i];
            const targetImage =
                categoryImages[cat.name] ||
                defaultCategoryImages[i % defaultCategoryImages.length];

            if (!cat.image || cat.image.trim() === "" || cat.image !== targetImage) {
                cat.image = targetImage;
                await cat.save();
                updatedCategoriesCount++;
                console.log(`Updated image for Category: "${cat.name}"`);
            }
        }
        console.log(`Finished checking categories. ${updatedCategoriesCount} updated.`);

        // 2. Update Services
        const services = await Service.find({}).populate("category");
        console.log(`Checking ${services.length} services...`);

        let updatedServicesCount = 0;

        for (const service of services) {
            const serviceName = service.name.toLowerCase();
            const catName = (service.category as any)?.name?.toLowerCase() || "";

            let photoPool: string[] = [];
            if (serviceName.includes("clean") || catName.includes("clean")) {
                photoPool = servicePhotosPool.cleaning;
            } else if (serviceName.includes("plumb") || serviceName.includes("pipe") || serviceName.includes("drain") || catName.includes("plumb")) {
                photoPool = servicePhotosPool.plumbing;
            } else if (serviceName.includes("electric") || serviceName.includes("wiring") || catName.includes("electric")) {
                photoPool = servicePhotosPool.electrical;
            } else if (serviceName.includes("auto") || serviceName.includes("brake") || serviceName.includes("car") || catName.includes("auto")) {
                photoPool = servicePhotosPool.auto;
            } else if (serviceName.includes("beauty") || serviceName.includes("hair") || serviceName.includes("massage") || serviceName.includes("facial") || catName.includes("beauty")) {
                photoPool = servicePhotosPool.beauty;
            } else if (serviceName.includes("lawn") || serviceName.includes("garden") || serviceName.includes("yard") || catName.includes("lawn")) {
                photoPool = servicePhotosPool.garden;
            } else {
                photoPool = servicePhotosPool.cleaning;
            }

            // Ensure photos array exists and has at least 2 high quality photos
            const needsUpdate =
                !service.photos ||
                service.photos.length === 0 ||
                service.photos.some((p) => !p || p.trim() === "");

            if (needsUpdate || service.photos.length < 2) {
                service.photos = photoPool;
                await service.save();
                updatedServicesCount++;
                console.log(`Updated photos for Service: "${service.name}" (${service.photos.length} photos)`);
            }
        }

        console.log(`Finished checking services. ${updatedServicesCount} updated.`);
        console.log("Image update script completed successfully!");
        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error("Error during image update:", error);
        process.exit(1);
    }
};

updateImages();
