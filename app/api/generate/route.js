import clientPromise from "@/lib/mongodb"

export async function POST(request) {

    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("bitlinks")
    const collection = db.collection("url")

    //check it the short url exist
    const doc = await collection.findOne({
        shorturl: body.shorturl
    })
    if(doc) {
        return Response.json({success: false, error: true, message: 'URL already exist!'})
    }

    const result = await collection.insertOne({
        url: body.url,
        shorturl: body.shorturl,
    });

    /*return new Response(
        JSON.stringify({ success: true, message: "URL generated successfully" }),
        { status: 200, headers: { "Content-Type": "application/json" } }
    );
}*/
    return Response.json({ success: true, error: false, message: 'URL generated successfully' })
  }