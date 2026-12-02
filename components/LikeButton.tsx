"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <Button
      variant={liked ? "danger" : "outline"}
      size="sm"
      aria-pressed={liked}
      onClick={() => setLiked((previous) => !previous)}
    >
      {liked ? "♥ Liked" : "♡ Like"}
    </Button>
  );
}
