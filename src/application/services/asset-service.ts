import { randomUUID } from "node:crypto";
import { db } from "@/infrastructure/persistence/db";
import { assets } from "@/infrastructure/persistence/schema";

export async function listAssets(projectId = "default-project") {
  return db.query.assets.findMany({
    where: (table, { eq }) => eq(table.projectId, projectId),
  });
}

export async function createAsset(input: {
  projectId: string;
  kind: string;
  label: string;
  url: string;
}) {
  const record = {
    id: randomUUID(),
    projectId: input.projectId,
    kind: input.kind,
    label: input.label,
    url: input.url,
    createdAt: new Date(),
  };

  db.insert(assets).values(record).run();
  return record;
}
