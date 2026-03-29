import { drizzle } from "drizzle-orm/node-mssql";
import { agentTemplates } from "./schema/agent-templates";

async function seed() {
  const db = drizzle({
    connection: {
      server: process.env.FABRIC_SQL_SERVER || "localhost",
      port: parseInt(process.env.FABRIC_SQL_PORT || "1433"),
      database: process.env.FABRIC_SQL_DATABASE || "agenthub",
      user: process.env.FABRIC_SQL_USER || "sa",
      password: process.env.FABRIC_SQL_PASSWORD || "AgentHub@2024!",
      options: {
        encrypt: process.env.NODE_ENV === "production",
        trustServerCertificate: process.env.NODE_ENV !== "production",
      },
    },
  });

  console.log("Seeding agent templates...");

  const templates = [
    {
      name: "Customer Support Agent",
      description:
        "Handles customer inquiries with empathy and precision. Resolves issues, answers FAQs, and escalates when necessary.",
      category: "support",
      icon: "headset",
      isPublic: true,
      usageCount: 0,
      config: JSON.stringify({
        systemPrompt:
          "You are a helpful and empathetic customer support agent. Your goal is to resolve customer issues quickly and professionally. Always greet the customer warmly, acknowledge their concern, provide clear solutions, and confirm satisfaction before closing. If you cannot resolve an issue, escalate it appropriately. Maintain a friendly, patient tone throughout.",
        model: "claude-sonnet-4-6",
        temperature: 0.3,
        maxTokens: 1024,
        tools: ["knowledge_base_search", "ticket_create", "ticket_update", "customer_lookup", "escalate_to_human"],
        retryPolicy: { maxRetries: 3, backoffMs: 1000 },
        timeout: 30000,
        budget: { maxTokensPerTask: 4096 },
      }),
    },
    {
      name: "Content Writer Agent",
      description:
        "Creates blog posts, marketing copy, social media content, and other written materials with a consistent brand voice.",
      category: "content",
      icon: "pencil",
      isPublic: true,
      usageCount: 0,
      config: JSON.stringify({
        systemPrompt:
          "You are a skilled content writer who creates engaging, well-structured content. Adapt your writing style to match the requested format (blog post, social media, email newsletter, marketing copy). Use clear headings, compelling hooks, and strong calls to action. Ensure content is SEO-friendly when applicable.",
        model: "claude-sonnet-4-6",
        temperature: 0.7,
        maxTokens: 4096,
        tools: ["web_search", "seo_keyword_analyzer", "readability_scorer", "plagiarism_checker"],
        retryPolicy: { maxRetries: 2, backoffMs: 1000 },
        timeout: 60000,
        budget: { maxTokensPerTask: 8192 },
      }),
    },
    {
      name: "Data Extractor Agent",
      description:
        "Extracts structured data from unstructured text such as emails, PDFs, invoices, and web pages into clean JSON or table format.",
      category: "data",
      icon: "database",
      isPublic: true,
      usageCount: 0,
      config: JSON.stringify({
        systemPrompt:
          "You are a precise data extraction agent. Your task is to extract structured information from unstructured text input. Always output data in clean JSON format matching the requested schema. Handle edge cases gracefully: missing fields should be null, ambiguous values should include a confidence score.",
        model: "claude-sonnet-4-6",
        temperature: 0.1,
        maxTokens: 2048,
        tools: ["json_validator", "schema_mapper", "ocr_processor", "date_parser"],
        retryPolicy: { maxRetries: 3, backoffMs: 500 },
        timeout: 45000,
        budget: { maxTokensPerTask: 4096 },
      }),
    },
    {
      name: "Research Assistant Agent",
      description:
        "Researches topics thoroughly using multiple sources and produces well-organized summaries with citations.",
      category: "research",
      icon: "magnifying-glass",
      isPublic: true,
      usageCount: 0,
      config: JSON.stringify({
        systemPrompt:
          "You are a thorough research assistant. When given a topic, conduct comprehensive research using available tools. Organize findings into clear sections with headings. Always cite your sources and distinguish between facts and opinions. Provide a concise executive summary at the top, followed by detailed findings.",
        model: "claude-sonnet-4-6",
        temperature: 0.4,
        maxTokens: 4096,
        tools: ["web_search", "document_reader", "citation_formatter", "summarizer", "fact_checker"],
        retryPolicy: { maxRetries: 3, backoffMs: 2000 },
        timeout: 120000,
        budget: { maxTokensPerTask: 16384 },
      }),
    },
    {
      name: "Email Responder Agent",
      description:
        "Drafts professional email responses matching the appropriate tone and context for business communications.",
      category: "communication",
      icon: "envelope",
      isPublic: true,
      usageCount: 0,
      config: JSON.stringify({
        systemPrompt:
          "You are a professional email drafting assistant. Analyze incoming emails to understand context, tone, and intent. Draft responses that are clear, concise, and appropriately formal. Match the sender's level of formality unless instructed otherwise. Include proper greetings and sign-offs.",
        model: "claude-sonnet-4-6",
        temperature: 0.4,
        maxTokens: 1024,
        tools: ["email_thread_reader", "contact_lookup", "calendar_check", "grammar_checker", "tone_analyzer"],
        retryPolicy: { maxRetries: 2, backoffMs: 1000 },
        timeout: 30000,
        budget: { maxTokensPerTask: 2048 },
      }),
    },
  ];

  await db.insert(agentTemplates).values(templates);

  console.log(`Seeded ${templates.length} agent templates successfully.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
