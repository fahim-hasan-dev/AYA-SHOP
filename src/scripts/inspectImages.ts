import mongoose from "mongoose";
import config from "../config";
import { CategoryModel } from "../app/modules/category/category.model";
import { Service } from "../app/modules/service/service.model";

const inspect = async () => {
    await mongoose.connect(config.database_url as string);

    const categories = await CategoryModel.find({});
    console.log("=== CATEGORIES ===");
    categories.forEach(c => console.log(`ID: ${c._id} | Name: "${c.name}" | Image: ${c.image}`));

    const services = await Service.find({}).populate("category");
    console.log("\n=== SERVICES ===");
    services.forEach(s => {
        console.log(`ID: ${s._id} | Name: "${s.name}" | Category: "${(s.category as any)?.name}" | Photos: ${JSON.stringify(s.photos)}`);
    });

    await mongoose.disconnect();
};

inspect();
