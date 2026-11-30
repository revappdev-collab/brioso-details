import { createFileRoute } from "@tanstack/react-router";
import { App } from "@/app/App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brioso Detail LLC" },
      {
        name: "description",
        content: "Book premium private aircraft detailing with Brioso Detail LLC.",
      },
    ],
  }),
  component: App,
});
