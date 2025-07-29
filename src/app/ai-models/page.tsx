import AiModelCard from "@/components/ui/AiModelCard";

const aiModels = [
  {
    name: "Gemini",
    description: "A family of multimodal models from Google AI.",
  },
  {
    name: "Claude",
    description: "A family of large language models from Anthropic.",
  },
  {
    name: "OpenAI",
    description: "A research and deployment company for artificial intelligence.",
  },
];

export default function AiModelsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">AI Models</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {aiModels.map((model) => (
          <AiModelCard key={model.name} name={model.name} description={model.description} />
        ))}
      </div>
    </div>
  );
}
