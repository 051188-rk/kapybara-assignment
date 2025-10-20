"use client";
import { api } from "@/app/providers";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function CategoryForm() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const utils = api.useUtils();
  const create = api.categories.create.useMutation({ onSuccess: async () => { setName(""); setDescription(""); await utils.categories.list.invalidate(); } });

  return (
    <div className="flex gap-2">
      <Input placeholder="Category name" value={name} onChange={(e) => setName(e.target.value)} />
      <Textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <Button onClick={() => create.mutate({ name, description })}>Add</Button>
    </div>
  );
}
