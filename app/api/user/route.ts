import Product from "../../../models/product";
import { mongodb } from "../../../utils/connectdb";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { name, price } = await req.json();
        await mongodb();

        const product = new Product({ name, price });
        await product.save();

        return NextResponse.json({ message: "Product saved successfully" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to save product" }, { status: 500 });
    }
}

export async function GET(req: Request) {
    try {
        await mongodb();

        const products = await Product.find();
        return NextResponse.json(products);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
    }
}
