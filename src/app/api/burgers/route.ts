import { getAllProducts } from "@/services/product";
import { NextResponse } from "next/server";

export async function GET() {
    let burgers = await getAllProducts();

    // Aceita URL completa ou o nome de um arquivo em public/burgers.
    burgers = burgers.map(burger => ({
        ...burger,
        image: burger.image.startsWith("https://")
            ? burger.image
            : `${process.env.NEXT_PUBLIC_BASE_URL}/burgers/${burger.image}`
    }));

    return NextResponse.json({ burgers });
}
