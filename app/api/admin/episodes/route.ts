import { NextRequest, NextResponse } from "next/server";
import { getAllEpisodes, addEpisode, deleteEpisode } from "@/lib/redis";

export async function GET() {
  try {
    const episodes = await getAllEpisodes();
    return NextResponse.json(episodes);
  } catch {
    return NextResponse.json({ error: "Failed to fetch episodes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, image, transistorEmbedId, publishedAt } = body;
    
    if (!title || !description || !publishedAt) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    const episode = await addEpisode({
      title,
      description,
      image: image || "",
      transistorEmbedId: transistorEmbedId || "",
      publishedAt,
    });
    
    return NextResponse.json(episode);
  } catch {
    return NextResponse.json({ error: "Failed to create episode" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    
    if (!id) {
      return NextResponse.json({ error: "Missing episode ID" }, { status: 400 });
    }
    
    await deleteEpisode(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete episode" }, { status: 500 });
  }
}