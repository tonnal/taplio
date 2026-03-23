import { createClient } from "@/lib/supabase/server";
import prisma from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { name, linkedinProfileUrl, headline, company, location, listId } = body;

  if (!name) {
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  }

  const contact = await prisma.contact.create({
    data: {
      userId: user.id,
      name,
      linkedinProfileUrl: linkedinProfileUrl || null,
      headline: headline || null,
      company: company || null,
      location: location || null,
      source: "IMPORT",
    },
  });

  if (listId) {
    await prisma.contactListMember.create({
      data: { contactId: contact.id, contactListId: listId },
    });
  }

  return NextResponse.json({ saved: true, id: contact.id });
}
