export interface McpTool {
  name: string;
  description: string;
  inputSchema: {
    type: string;
    properties: Record<string, { type: string; description: string }>;
    required: string[];
  };
  mockResponse: Record<string, unknown>;
}

export interface Adapter {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  toolCount: number;
  tools: McpTool[];
  status: "live" | "beta" | "coming-soon";
}

export const adapters: Adapter[] = [
  {
    id: "notion",
    name: "Notion",
    tagline: "Docs, databases, and pages for agents",
    icon: "FileText",
    toolCount: 4,
    status: "live",
    tools: [
      {
        name: "create_page",
        description: "Create a new Notion page in a specified parent page or database",
        inputSchema: {
          type: "object",
          properties: {
            parent_id: { type: "string", description: "The ID of the parent page or database" },
            title: { type: "string", description: "The title of the new page" },
            content: { type: "string", description: "Optional markdown content for the page body" },
          },
          required: ["parent_id", "title"],
        },
        mockResponse: {
          id: "page_9f2a1b3c4d5e",
          url: "https://notion.so/My-New-Page-9f2a1b3c4d5e",
          created_time: "2025-01-15T03:22:00Z",
          last_edited_time: "2025-01-15T03:22:00Z",
          parent: { type: "database_id", database_id: "db_a1b2c3d4e5f6" },
          archived: false,
        },
      },
      {
        name: "search_pages",
        description: "Search Notion pages and databases by query string",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "The search query string" },
            filter_type: { type: "string", description: "Filter by 'page' or 'database'" },
          },
          required: ["query"],
        },
        mockResponse: {
          results: [
            { id: "page_abc123", title: "Q1 Planning", url: "https://notion.so/Q1-Planning-abc123", last_edited_time: "2025-01-14T10:00:00Z" },
            { id: "page_def456", title: "Product Roadmap", url: "https://notion.so/Product-Roadmap-def456", last_edited_time: "2025-01-13T15:30:00Z" },
          ],
          total: 2,
        },
      },
      {
        name: "update_page",
        description: "Update the title or properties of an existing Notion page",
        inputSchema: {
          type: "object",
          properties: {
            page_id: { type: "string", description: "The ID of the page to update" },
            title: { type: "string", description: "New title for the page" },
            archived: { type: "boolean", description: "Whether to archive the page" },
          },
          required: ["page_id"],
        },
        mockResponse: {
          id: "page_abc123",
          url: "https://notion.so/Updated-Page-abc123",
          last_edited_time: "2025-01-15T03:25:00Z",
          archived: false,
        },
      },
      {
        name: "get_database",
        description: "Retrieve a Notion database schema and its properties",
        inputSchema: {
          type: "object",
          properties: {
            database_id: { type: "string", description: "The ID of the database to retrieve" },
          },
          required: ["database_id"],
        },
        mockResponse: {
          id: "db_a1b2c3d4e5f6",
          title: "Project Tracker",
          properties: {
            Name: { type: "title" },
            Status: { type: "select", options: ["Todo", "In Progress", "Done"] },
            Assignee: { type: "people" },
            Due: { type: "date" },
          },
          created_time: "2024-11-01T00:00:00Z",
        },
      },
    ],
  },
  {
    id: "slack",
    name: "Slack",
    tagline: "Send messages and read channels programmatically",
    icon: "MessageSquare",
    toolCount: 3,
    status: "live",
    tools: [
      {
        name: "send_message",
        description: "Send a message to a Slack channel or direct message",
        inputSchema: {
          type: "object",
          properties: {
            channel: { type: "string", description: "Channel ID or name (e.g. #general or C01234ABC)" },
            text: { type: "string", description: "The message text to send" },
            thread_ts: { type: "string", description: "Thread timestamp to reply to a specific thread" },
          },
          required: ["channel", "text"],
        },
        mockResponse: {
          ok: true,
          channel: "C01234ABC",
          ts: "1705286400.123456",
          message: { text: "Hello from MCPBridge!", user: "U0AGENT001", ts: "1705286400.123456" },
        },
      },
      {
        name: "list_channels",
        description: "List all public channels in the Slack workspace",
        inputSchema: {
          type: "object",
          properties: {
            exclude_archived: { type: "boolean", description: "Whether to exclude archived channels" },
            limit: { type: "number", description: "Maximum number of channels to return" },
          },
          required: [],
        },
        mockResponse: {
          ok: true,
          channels: [
            { id: "C01234ABC", name: "general", member_count: 42, is_private: false },
            { id: "C05678DEF", name: "engineering", member_count: 18, is_private: false },
            { id: "C09012GHI", name: "product", member_count: 12, is_private: false },
          ],
        },
      },
      {
        name: "get_thread",
        description: "Retrieve all messages in a Slack thread",
        inputSchema: {
          type: "object",
          properties: {
            channel: { type: "string", description: "Channel ID containing the thread" },
            thread_ts: { type: "string", description: "The timestamp of the parent message" },
          },
          required: ["channel", "thread_ts"],
        },
        mockResponse: {
          ok: true,
          messages: [
            { ts: "1705286400.000001", text: "Anyone seen the deploy logs?", user: "U001" },
            { ts: "1705286400.000002", text: "Yeah, build failed on main.", user: "U002" },
            { ts: "1705286400.000003", text: "Fixing now.", user: "U003" },
          ],
          has_more: false,
        },
      },
    ],
  },
  {
    id: "salesforce",
    name: "Salesforce",
    tagline: "CRM operations — leads, contacts, deals",
    icon: "Users",
    toolCount: 5,
    status: "live",
    tools: [
      {
        name: "create_lead",
        description: "Create a new lead record in Salesforce",
        inputSchema: {
          type: "object",
          properties: {
            first_name: { type: "string", description: "Lead's first name" },
            last_name: { type: "string", description: "Lead's last name" },
            email: { type: "string", description: "Lead's email address" },
            company: { type: "string", description: "Lead's company name" },
            phone: { type: "string", description: "Lead's phone number" },
          },
          required: ["last_name", "email", "company"],
        },
        mockResponse: {
          id: "00Q1a000001ABCDEF",
          success: true,
          errors: [],
          created: true,
        },
      },
      {
        name: "get_contact",
        description: "Retrieve a Salesforce contact by ID or email",
        inputSchema: {
          type: "object",
          properties: {
            contact_id: { type: "string", description: "Salesforce Contact ID" },
            email: { type: "string", description: "Contact email to look up" },
          },
          required: [],
        },
        mockResponse: {
          Id: "0031a000001XYZABC",
          FirstName: "Sarah",
          LastName: "Chen",
          Email: "sarah.chen@acme.com",
          Phone: "+1-555-0100",
          AccountId: "0011a000001ACCOUNT",
          Title: "VP of Engineering",
        },
      },
      {
        name: "update_opportunity",
        description: "Update an existing Salesforce opportunity stage or amount",
        inputSchema: {
          type: "object",
          properties: {
            opportunity_id: { type: "string", description: "Salesforce Opportunity ID" },
            stage: { type: "string", description: "New opportunity stage (e.g. 'Closed Won')" },
            amount: { type: "number", description: "Updated deal amount in USD" },
          },
          required: ["opportunity_id"],
        },
        mockResponse: {
          id: "0061a000002OPPORT",
          success: true,
          errors: [],
        },
      },
      {
        name: "search_accounts",
        description: "Search Salesforce accounts by name or domain",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "Company name or domain to search" },
            limit: { type: "number", description: "Maximum results to return" },
          },
          required: ["query"],
        },
        mockResponse: {
          records: [
            { Id: "0011a000001ACC001", Name: "Acme Corp", Website: "acme.com", AnnualRevenue: 5000000 },
            { Id: "0011a000001ACC002", Name: "Acme Subsidiaries", Website: "acme-sub.com", AnnualRevenue: 1200000 },
          ],
          totalSize: 2,
          done: true,
        },
      },
      {
        name: "create_task",
        description: "Create a follow-up task linked to a contact or opportunity",
        inputSchema: {
          type: "object",
          properties: {
            subject: { type: "string", description: "Task subject line" },
            who_id: { type: "string", description: "Contact or Lead ID to link the task to" },
            what_id: { type: "string", description: "Opportunity or Account ID" },
            due_date: { type: "string", description: "Due date in YYYY-MM-DD format" },
          },
          required: ["subject"],
        },
        mockResponse: {
          id: "00T1a000003TASKID",
          success: true,
          errors: [],
          created: true,
        },
      },
    ],
  },
  {
    id: "linear",
    name: "Linear",
    tagline: "Issue tracking for engineering teams",
    icon: "GitBranch",
    toolCount: 4,
    status: "live",
    tools: [
      {
        name: "create_issue",
        description: "Create a new issue in a Linear team",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string", description: "Issue title" },
            description: { type: "string", description: "Markdown description" },
            team_id: { type: "string", description: "Linear team ID" },
            priority: { type: "number", description: "Priority 0 (none) to 4 (urgent)" },
          },
          required: ["title", "team_id"],
        },
        mockResponse: {
          id: "ISS-1024",
          url: "https://linear.app/yourteam/issue/ISS-1024",
          title: "Fix authentication token refresh",
          state: { name: "Todo", color: "#e2e2e2" },
          priority: 2,
          createdAt: "2025-01-15T03:22:00Z",
        },
      },
      {
        name: "list_issues",
        description: "List issues for a team with optional filters",
        inputSchema: {
          type: "object",
          properties: {
            team_id: { type: "string", description: "Linear team ID" },
            state: { type: "string", description: "Filter by state: 'todo', 'in_progress', 'done'" },
            assignee_id: { type: "string", description: "Filter by assignee user ID" },
          },
          required: ["team_id"],
        },
        mockResponse: {
          nodes: [
            { id: "ISS-1021", title: "Migrate database schema", state: "in_progress", priority: 1 },
            { id: "ISS-1022", title: "Add rate limiting", state: "todo", priority: 2 },
            { id: "ISS-1023", title: "Update API docs", state: "todo", priority: 3 },
          ],
          pageInfo: { hasNextPage: false },
        },
      },
      {
        name: "update_issue",
        description: "Update the state, priority, or assignee of an issue",
        inputSchema: {
          type: "object",
          properties: {
            issue_id: { type: "string", description: "Linear issue ID (e.g. ISS-1024)" },
            state_id: { type: "string", description: "New state ID" },
            assignee_id: { type: "string", description: "User ID to assign" },
            priority: { type: "number", description: "New priority level" },
          },
          required: ["issue_id"],
        },
        mockResponse: {
          id: "ISS-1024",
          updatedAt: "2025-01-15T03:30:00Z",
          state: { name: "In Progress", color: "#f2c94c" },
        },
      },
      {
        name: "get_project",
        description: "Retrieve a Linear project and its milestone status",
        inputSchema: {
          type: "object",
          properties: {
            project_id: { type: "string", description: "Linear project ID" },
          },
          required: ["project_id"],
        },
        mockResponse: {
          id: "proj_abc123",
          name: "Q1 Infrastructure Overhaul",
          description: "Migrate to new infra stack",
          progress: 0.62,
          state: "started",
          targetDate: "2025-03-31",
          issueCount: 24,
          completedIssueCount: 15,
        },
      },
    ],
  },
  {
    id: "hubspot",
    name: "HubSpot",
    tagline: "Marketing, sales, and CRM in one",
    icon: "TrendingUp",
    toolCount: 3,
    status: "live",
    tools: [
      {
        name: "create_contact",
        description: "Create a new contact in HubSpot CRM",
        inputSchema: {
          type: "object",
          properties: {
            email: { type: "string", description: "Contact's email address (required, unique)" },
            firstname: { type: "string", description: "Contact's first name" },
            lastname: { type: "string", description: "Contact's last name" },
            company: { type: "string", description: "Company name" },
            jobtitle: { type: "string", description: "Job title" },
          },
          required: ["email"],
        },
        mockResponse: {
          id: "45201938",
          properties: {
            email: "alex@startup.io",
            firstname: "Alex",
            lastname: "Rivera",
            company: "Startup IO",
            createdate: "2025-01-15T03:22:00Z",
          },
          createdAt: "2025-01-15T03:22:00Z",
        },
      },
      {
        name: "get_deal",
        description: "Retrieve a HubSpot deal by ID with pipeline stage",
        inputSchema: {
          type: "object",
          properties: {
            deal_id: { type: "string", description: "HubSpot deal ID" },
          },
          required: ["deal_id"],
        },
        mockResponse: {
          id: "12345678",
          properties: {
            dealname: "Acme Corp — Enterprise Plan",
            amount: "24000",
            dealstage: "contractsent",
            pipeline: "default",
            closedate: "2025-02-28T00:00:00Z",
            hs_deal_stage_probability: "0.9",
          },
        },
      },
      {
        name: "send_email",
        description: "Send a one-to-one email via HubSpot to a contact",
        inputSchema: {
          type: "object",
          properties: {
            contact_id: { type: "string", description: "HubSpot contact ID" },
            subject: { type: "string", description: "Email subject line" },
            body: { type: "string", description: "HTML or plain text email body" },
            from_name: { type: "string", description: "Sender display name" },
          },
          required: ["contact_id", "subject", "body"],
        },
        mockResponse: {
          status: "sent",
          emailCampaignId: 98765,
          sentAt: "2025-01-15T03:22:05Z",
          recipient: "alex@startup.io",
        },
      },
    ],
  },
];
