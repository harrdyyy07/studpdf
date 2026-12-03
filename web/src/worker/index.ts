import { createRouteHandler } from "uploadthing/server";
import { ourFileRouter } from "./uploadthingCore";

interface Env {
  ASSETS?: { fetch: (req: Request) => Promise<Response> };
  UPLOADTHING_TOKEN?: string;
  NOTES_GOOGLE_SHEET_WEBHOOK_URL?: string;
  APTITUDE_GOOGLE_SHEET_WEBHOOK_URL?: string;
  GOOGLE_SHEET_WEBHOOK_URL?: string;
}

const DEFAULT_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbz2mhTGASB3y78ueo1lGov5_WyJvQ3jZbufn-VOd8DAZdbzxHn9cG5VKXvUtTyt166RBw/exec";
const DEFAULT_NOTES_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxMcAAgcAZfPldSYOW63dBZBCO7u7zkLNs2RaGecM9oI7HMQXM_K-EgQGJKwbx3epf7/exec";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function handleSubmitForm(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") {
    return jsonResponse({ success: false, error: "Method not allowed" }, 405);
  }
  try {
    const body = (await req.json()) as Record<string, any>;
    const webhookUrl = env.NOTES_GOOGLE_SHEET_WEBHOOK_URL || DEFAULT_NOTES_WEBHOOK_URL;

    const rawFiles = Array.isArray(body.files) ? body.files : [];
    const fileUrls = rawFiles.map((f: any) => f?.url || f).filter(Boolean).join("\n");
    const fileNames = rawFiles.map((f: any) => f?.name || "").filter(Boolean).join(", ");

    const materialTypesArray = Array.isArray(body.materialTypes)
      ? body.materialTypes
      : body.materialTypes
        ? [body.materialTypes]
        : [];
    const materialTypesStr = materialTypesArray.join(", ");

    const payload = {
      timestamp: new Date().toISOString(),
      fullName: body.fullName || "",
      collegeName: body.collegeName || "",
      email: body.email || "",
      phone: body.phone || "",
      scheme: body.scheme || "",
      branch: body.branch || "",
      semester: body.semester || "",
      subjectCode: body.subjectCode || "",
      subjectName: body.subjectName || "",
      hallOfFame: body.hallOfFame || "",
      materialTypes: materialTypesArray,
      materialTypesString: materialTypesStr,
      materials: materialTypesStr,
      files: rawFiles,
      fileUrls,
      fileNames,
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();
    let data: unknown = {};
    try {
      data = JSON.parse(responseText);
    } catch {
      data = { result: responseText };
    }

    if (!response.ok) {
      return jsonResponse(
        {
          success: false,
          error: `Google Sheets returned HTTP ${response.status}`,
          details: responseText,
        },
        502,
      );
    }

    return jsonResponse({
      success: true,
      message: "Submission recorded successfully in Google Sheets",
      data,
    });
  } catch (error: any) {
    return jsonResponse(
      { success: false, error: error?.message || "Server error during submission" },
      500,
    );
  }
}

async function handleSubmitScore(req: Request, env: Env): Promise<Response> {
  if (req.method !== "POST") {
    return jsonResponse({ success: false, error: "Method not allowed" }, 405);
  }
  try {
    const body = (await req.json()) as Record<string, any>;
    const webhookUrl =
      env.APTITUDE_GOOGLE_SHEET_WEBHOOK_URL ||
      env.GOOGLE_SHEET_WEBHOOK_URL ||
      DEFAULT_WEBHOOK_URL;

    if (!webhookUrl) {
      return jsonResponse(
        { success: false, error: "Google Sheet Webhook URL is not configured." },
        500,
      );
    }

    const percentage = body.percentage ?? 0;
    const payload = {
      timestamp: new Date().toISOString(),
      studentName: body.studentName || "Anonymous Student",
      usn: body.usn || "N/A",
      email: body.email || "N/A",
      branch: body.branch || "General Engineering",
      collegeName: body.collegeName || "Engineering College",
      testMode: body.testMode || "Placement Mock Test",
      companyFilter: body.companyFilter || "All Companies",
      score: body.score ?? 0,
      totalMarks: body.totalMarks ?? 0,
      percentage,
      timeTakenSeconds: body.timeTakenSeconds ?? 0,
      resultStatus: percentage >= 60 ? "PASSED 🚀" : "NEEDS IMPROVEMENT 📈",
      details: body.categoryBreakdown || {},
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Google Apps Script returned HTTP status ${response.status}`);
    }

    let resultData: unknown = {};
    try {
      resultData = await response.json();
    } catch {
      resultData = { success: true };
    }

    return jsonResponse({
      success: true,
      message: "Score successfully recorded in Google Sheet! 🎉",
      data: resultData,
    });
  } catch (error: any) {
    return jsonResponse(
      {
        success: false,
        error: error?.message || "Server error while submitting score to Google Sheet",
      },
      500,
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/submit-form") {
      return handleSubmitForm(request, env);
    }

    if (url.pathname === "/api/student-tools/aptitude-test/submit-score") {
      return handleSubmitScore(request, env);
    }

    if (url.pathname === "/api/uploadthing" || url.pathname.startsWith("/api/uploadthing/")) {
      const handler = createRouteHandler({
        router: ourFileRouter,
        config: {
          token: env.UPLOADTHING_TOKEN,
        },
      });
      return handler(request);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  },
};
