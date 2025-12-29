"use server";

import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"; // Use server session check
import { Order } from "@prisma/client";

export const createCheckoutSession = async ({ configId }: { configId: string }) => {
    const configuration = await db.configuration.findUnique({
        where: { id: configId },
    });

    if (!configuration) {
        throw new Error("No such configuration found");
    }

    const { getUser } = getKindeServerSession();
    const user = await getUser();

    if (!user) {
        throw new Error("You need to be logged in");
    }

    const { finish, material } = configuration;

    let price = 24.00; // Base price
    if (finish === "textured") price += 3.00;
    if (material === "polycarbonate") price += 5.00;

    // Search for existing order
    let order: Order | null = null; // actually undefined usually

    // Create order in DB
    // Check if we already have an order for this config + user to duplicate? 
    // For simplicity, always create new order or update existing if purely draft.
    // Here we'll create a new order record.

    const existingOrder = await db.order.findFirst({
        where: {
            userId: user.id,
            configurationId: configId,
        }
    })

    if (existingOrder) {
        order = existingOrder
    } else {
        order = await db.order.create({
            data: {
                amount: price,
                userId: user.id,
                configurationId: configuration.id,
            },
        });
    }

    const product = await stripe.products.create({
        name: "Custom iPhone Case",
        images: [configuration.imageUrl],
        default_price_data: {
            currency: "USD",
            unit_amount: Math.round(price * 100),
        },
    });

    const stripeSession = await stripe.checkout.sessions.create({
        success_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/thank-you?orderId=${order.id}`,
        cancel_url: `${process.env.NEXT_PUBLIC_SERVER_URL}/configure/preview?id=${configuration.id}`,
        payment_method_types: ["card"], // apple_pay, etc
        mode: "payment",
        shipping_address_collection: { allowed_countries: ["US", "DE"] },
        metadata: {
            userId: user.id,
            orderId: order.id,
        },
        line_items: [{ price: product.default_price as string, quantity: 1 }],
    });

    return { url: stripeSession.url };
};
