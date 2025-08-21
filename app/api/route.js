import { NextResponse } from "next/server";
import { ConnectDB } from "@/lib/config/db";
import TodoModel from "@/lib/config/models/TodoModel";

const LoadDB = async () => {
    await ConnectDB();
}

LoadDB();

// Call ConnectDB when the module loads
// ConnectDB().catch(console.error);

export async function GET(request) {
    const todos = await TodoModel.find({});
    return NextResponse.json({todo: todos});
}

export async function POST(request) {
    const {title, description} = await request.json();
    await TodoModel.create({title, description});
    return NextResponse.json({message: 'Todo created'});
}

export async function DELETE(request) {
    const id = await request.nextUrl.searchParams.get('id');
    await TodoModel.findByIdAndDelete(id);
    return NextResponse.json({message: 'Todo deleted'});
}

export async function PUT(request) {
    //console.log('hi');
    const id = await request.nextUrl.searchParams.get('id');
    
    await TodoModel.findByIdAndUpdate(id, {
        $set: {
            isCompleted: true,
        }
    });
    return NextResponse.json({message: 'Todo completed'});
}