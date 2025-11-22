// import { NextResponse } from "next/server";

// type KeywordIdea = {
//   keyword: string;
//   avgMonthlySearches: number;
//   competition: "Low" | "Medium" | "High";
//   topOfPageBidLow: number;
//   topOfPageBidHigh: number;
//   location: string;
// };

// const COMPETITION: KeywordIdea["competition"][] = ["Low", "Medium", "High"];

// export async function POST(request: Request) {
//   const { keywords = [], location = "IN" } = await request.json();

//   const normalizedKeywords: string[] = Array.isArray(keywords)
//     ? keywords.map((keyword) => String(keyword).trim()).filter(Boolean)
//     : [];

//   if (!normalizedKeywords.length) {
//     return NextResponse.json(
//       { error: "At least one keyword is required.", data: [] },
//       { status: 400 },
//     );
//   }

//   // Simulate network latency to better mirror an external API call
//   await new Promise((resolve) => setTimeout(resolve, 800));

//   const ideas: KeywordIdea[] = normalizedKeywords.map((keyword, index) => {
//     const randomSeed = (index + 1) * 173;
//     const avgMonthlySearches = Math.max(
//       90,
//       Math.round(3200 - randomSeed * 1.3 + Math.random() * 500),
//     );

//     return {
//       keyword,
//       avgMonthlySearches,
//       competition: COMPETITION[index % COMPETITION.length],
//       topOfPageBidLow: Number((1.1 + index * 0.35).toFixed(2)),
//       topOfPageBidHigh: Number((2.35 + index * 0.55).toFixed(2)),
//       location,
//     };
//   });

//   return NextResponse.json({ data: ideas, location });
// }

// export function GET() {
//   return NextResponse.json({
//     message:
//       "POST keywords and location to this endpoint to receive keyword ideas.",
//     example: {
//       keywords: ["black galaxy granite"],
//       location: "IN",
//     },
//   });
// }

import { NextResponse } from "next/server";

type KeywordIdea = {
  keyword: string;
  avgMonthlySearches: number;
  competition: string;
  topOfPageBidLow: number;
  topOfPageBidHigh: number;
  location: string;
};

function generateStaticIdeas(keywords: string[], location: string) {
  return keywords.map((keyword, index) => ({
    keyword,
    avgMonthlySearches: 500 + Math.floor(Math.random() * 500),
    competition: ["Low", "Medium", "High"][index % 3],
    topOfPageBidLow: Number((1.2 + index * 0.4).toFixed(2)),
    topOfPageBidHigh: Number((2.4 + index * 0.6).toFixed(2)),
    location,
  }));
}

export async function POST(request: Request) {
  const { keywords = [], location = "IN" } = await request.json();

  const cleanKeywords = Array.isArray(keywords)
    ? keywords.map((k) => String(k).trim()).filter(Boolean)
    : [];

  if (!cleanKeywords.length) {
    return NextResponse.json(
      { error: "At least one keyword is required.", data: [] },
      { status: 400 }
    );
  }

  const staticData = generateStaticIdeas(cleanKeywords, location);

  return NextResponse.json({
    mode: "static",
    data: staticData,
    location,
  });
}

export function GET() {
  return NextResponse.json({
    message: "Use POST to get STATIC keyword ideas.",
    example: {
      keywords: ["black galaxy granite"],
      location: "IN",
    },
  });
}
