export function GET(request: Request) {
  console.log("server: ", "Server API called");
  return Response.json({ hello: "world" });
}
