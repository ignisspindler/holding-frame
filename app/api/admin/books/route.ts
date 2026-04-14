import { NextRequest, NextResponse } from "next/server";
import { getAllBooks, addBook, deleteBook } from "@/lib/redis";

export async function GET() {
  try {
    const books = await getAllBooks();
    return NextResponse.json(books);
  } catch {
    return NextResponse.json({ error: "Failed to fetch books" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, author, description, thumbnail, link } = body;
    
    if (!title || !author || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    const book = await addBook({
      title,
      author,
      description,
      thumbnail: thumbnail || "",
      link: link || "",
    });
    
    return NextResponse.json(book);
  } catch {
    return NextResponse.json({ error: "Failed to create book" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    
    if (!id) {
      return NextResponse.json({ error: "Missing book ID" }, { status: 400 });
    }
    
    await deleteBook(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete book" }, { status: 500 });
  }
}