import { NextResponse } from "next/server";
import { createAsset, listAssets } from "@/application/services/asset-service";
import { assetUploadSchema } from "@/lib/schemas/workflow";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId") ?? "default-project";
  const items = await listAssets(projectId);

  return NextResponse.json({
    items,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = assetUploadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const item = await createAsset(parsed.data);

  return NextResponse.json({
    item,
  });
}
