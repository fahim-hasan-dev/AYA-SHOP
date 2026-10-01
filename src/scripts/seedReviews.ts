import mongoose from "mongoose";
import bcrypt from "bcrypt";
import config from "../config";
import { User } from "../app/modules/user/user.model";
import { Service } from "../app/modules/service/service.model";
import { Review } from "../app/modules/review/review.model";
import { USER_ROLES, USER_STATUS } from "../enum/user";

const sampleClients = [
    {
        email: "sarah.jenkins@example.com",
        fullName: "Sarah Jenkins",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
        phone: "+12025550191",
    },
    {
        email: "michael.chen@example.com",
        fullName: "Michael Chen",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400",
        phone: "+12025550192",
    },
    {
        email: "emily.watson@example.com",
        fullName: "Emily Watson",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
        phone: "+12025550193",
    },
    {
        email: "james.wilson@example.com",
        fullName: "James Wilson",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
        phone: "+12025550194",
    },
    {
        email: "lisa.anderson@example.com",
        fullName: "Lisa Anderson",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
        phone: "+12025550195",
    },
    {
        email: "robert.taylor@example.com",
        fullName: "Robert Taylor",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400",
        phone: "+12025550196",
    },
];

const sampleComments = [
    { rating: 5, comment: "Absolutely fantastic service! Arrived right on time and did a spotless job. Highly recommended!" },
    { rating: 5, comment: "Extremely professional team. Everything was handled with great care and perfection." },
    { rating: 4, comment: "Great experience overall. Communication was clear and the result exceeded my expectations." },
    { rating: 5, comment: "Top quality work! Very polite and dedicated. Will definitely hire again!" },
    { rating: 4, comment: "Very satisfied with the service provided. Punctual, efficient, and great value for money." },
    { rating: 5, comment: "Outstanding service! Pay attention to every small detail. 10/10!" },
    { rating: 5, comment: "Super friendly and hardworking staff. Made everything hassle-free!" },
    { rating: 4, comment: "Reliable and fast response. Done exactly as requested." },
];

const seedReviews = async () => {
    try {
        console.log("Connecting to database...", config.database_url);
        await mongoose.connect(config.database_url as string);
        console.log("Connected successfully!");

        // 1. Ensure seed clients exist
        console.log("Ensuring sample client users exist...");
        const rawPassword = "Client@123456";
        const hashedPassword = await bcrypt.hash(rawPassword, Number(config.bcrypt_salt_rounds || 12));

        const clientUsers: any[] = [];

        for (const clientData of sampleClients) {
            let client = await User.findOne({ email: clientData.email });
            if (!client) {
                client = await User.create({
                    ...clientData,
                    password: hashedPassword,
                    role: USER_ROLES.CLIENT,
                    status: USER_STATUS.ACTIVE,
                    verified: true,
                    authentication: {
                        restrictionLeftAt: null,
                        resetPassword: false,
                        wrongLoginAttempts: 0,
                        oneTimeCode: "",
                        latestRequestAt: new Date(),
                    },
                });
                console.log(`Created sample client: ${clientData.fullName}`);
            }
            clientUsers.push(client);
        }

        // Also fetch any existing client users from DB
        const existingClients = await User.find({ role: USER_ROLES.CLIENT });
        const allClients = [...clientUsers];
        for (const c of existingClients) {
            if (!allClients.some((ac) => ac._id.toString() === c._id.toString())) {
                allClients.push(c);
            }
        }

        console.log(`Available clients for reviewing: ${allClients.length}`);

        // 2. Fetch all services
        const services = await Service.find({});
        if (services.length === 0) {
            console.log("No services found in database! Run seedData first.");
            process.exit(1);
        }

        console.log(`Found ${services.length} services. Adding customer reviews...`);

        let newReviewsCount = 0;

        for (const service of services) {
            if (!service.provider) continue;

            // Pick 2-4 clients to review this service
            const reviewCountForService = Math.floor(Math.random() * 3) + 2; // 2 to 4 reviews
            // Shuffle clients
            const shuffledClients = [...allClients].sort(() => 0.5 - Math.random());

            for (let i = 0; i < Math.min(reviewCountForService, shuffledClients.length); i++) {
                const client = shuffledClients[i];

                // Check if client already reviewed this service
                const existingReview = await Review.findOne({
                    service: service._id,
                    client: client._id,
                });

                if (!existingReview) {
                    const sample = sampleComments[Math.floor(Math.random() * sampleComments.length)];
                    await Review.create({
                        service: service._id,
                        client: client._id,
                        business: service.provider,
                        rating: sample.rating,
                        comment: sample.comment,
                    });
                    newReviewsCount++;
                }
            }

            // Recalculate average rating & total count for service
            const stats = await Review.aggregate([
                { $match: { service: service._id } },
                {
                    $group: {
                        _id: "$service",
                        averageRating: { $avg: "$rating" },
                        total: { $sum: 1 },
                    },
                },
            ]);

            if (stats.length > 0) {
                const avgRating = parseFloat(stats[0].averageRating.toFixed(1));
                const total = stats[0].total;

                await Service.findByIdAndUpdate(service._id, {
                    $set: {
                        "rating.averageRating": avgRating,
                        "rating.total": total,
                    },
                });
            }
        }

        console.log(`Successfully added ${newReviewsCount} new customer reviews across services!`);
        console.log("Updated service ratings and review totals in database.");
        console.log("Seeding reviews complete! Closing DB connection...");
        await mongoose.disconnect();
        process.exit(0);
    } catch (error) {
        console.error("Error during seeding reviews:", error);
        process.exit(1);
    }
};

seedReviews();
