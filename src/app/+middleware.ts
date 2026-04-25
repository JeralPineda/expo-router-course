export const unstable_settings = {
  matcher: {
    // Only run on POST requests
    methods: ["GET"],
    // Only run on API routes and specific paths
    patterns: ["/api/[...path]"],
  },
};

export default function middleware(request: Request) {
  console.log("middleware: ", request.headers);

  // auth failed
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
